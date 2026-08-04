/**
 * ==========================================================================
 * FASHIONAURA - GOOGLE APPS SCRIPT DATABASE & EMAIL AUTOMATION BACKEND
 * 
 * Functions:
 * 1. doPost(e)          - Capture form submission, save to Google Sheet, trigger emails
 * 2. doGet(e)           - Service health check
 * 3. sendClientEmail()  - Send colorful, responsive confirmation email to client
 * 4. sendOwnerEmail()   - Send detailed notification email to store owner/admin
 * ==========================================================================
 */

// CONFIGURATION: Replace with Store Owner / Admin Email Address
var STORE_OWNER_EMAIL = "storeowner@fashionaura.com"; // Change to your preferred admin email
var STORE_NAME = "FashionAura";
var WEBSITE_URL = "https://fashionaura.com"; // Replace with your live website URL if deployed

/**
 * Handle HTTP POST Requests from Web Frontend
 */
function doPost(e) {
  var lock = LockService.getScriptLock();
  // Wait up to 10 seconds to prevent concurrent write collisions
  lock.tryLock(10000);

  try {
    // 1. Open Active Spreadsheet & Target Sheet
    var doc = SpreadsheetApp.getActiveSpreadsheet();
    var sheet = doc.getSheetByName("Contact Submissions");

    // Auto-Create Sheet tab and Headers if missing
    if (!sheet) {
      sheet = doc.insertSheet("Contact Submissions");
      sheet.appendRow([
        "Timestamp",
        "Name",
        "Email",
        "Mobile Number",
        "Address",
        "Message"
      ]);

      // Format Header Row
      var headerRange = sheet.getRange(1, 1, 1, 6);
      headerRange.setBackground("#7B68EE");
      headerRange.setFontColor("#FFFFFF");
      headerRange.setFontWeight("bold");
      headerRange.setFontSize(11);
      sheet.setFrozenRows(1);
      sheet.setRowHeight(1, 35);
    }

    // 2. Parse Incoming JSON Payload or Form Parameters
    var data = {};
    if (e.postData && e.postData.contents) {
      data = JSON.parse(e.postData.contents);
    } else if (e.parameter) {
      data = e.parameter;
    }

    // Extract Form Values
    var name = (data.name || "").trim();
    var email = (data.email || "").trim();
    var mobile = (data.mobile || "").trim();
    var address = (data.address || "").trim();
    var message = (data.message || "").trim();
    var timestamp = new Date();

    // Data Validation
    if (!name || !email || !message) {
      return ContentService.createTextOutput(
        JSON.stringify({
          status: "error",
          message: "Validation Error: Name, Email, and Message are required."
        })
      ).setMimeType(ContentService.MimeType.JSON);
    }

    // 3. Append Row to Google Sheet Database
    sheet.appendRow([
      timestamp,
      name,
      email,
      mobile,
      address,
      message
    ]);

    // Format latest inserted row for clean appearance
    var lastRow = sheet.getLastRow();
    sheet.getRange(lastRow, 1).setNumberFormat("yyyy-mm-dd hh:mm:ss");

    // 4. Trigger Automated Email Notifications (Client & Owner)
    var emailPayload = {
      name: name,
      email: email,
      mobile: mobile,
      address: address,
      message: message,
      timestamp: Utilities.formatDate(timestamp, Session.getScriptTimeZone(), "MMMM dd, yyyy - hh:mm a")
    };

    // Send Client Confirmation Email
    try {
      sendClientConfirmationEmail(emailPayload);
    } catch (clientEmailErr) {
      Logger.log("Client Email Error: " + clientEmailErr.toString());
    }

    // Send Owner Notification Email
    try {
      sendOwnerNotificationEmail(emailPayload);
    } catch (ownerEmailErr) {
      Logger.log("Owner Email Error: " + ownerEmailErr.toString());
    }

    // 5. Return Success Response with CORS Enabled
    return ContentService.createTextOutput(
      JSON.stringify({
        status: "success",
        message: "Submission logged into Google Sheets and notification emails dispatched!",
        rowInserted: lastRow
      })
    ).setMimeType(ContentService.MimeType.JSON);

  } catch (error) {
    return ContentService.createTextOutput(
      JSON.stringify({
        status: "error",
        message: "Server Error: " + error.toString()
      })
    ).setMimeType(ContentService.MimeType.JSON);

  } finally {
    lock.releaseLock();
  }
}

/**
 * Handle GET Requests (API Status Check)
 */
function doGet(e) {
  return ContentService.createTextOutput(
    JSON.stringify({
      status: "active",
      service: "FashionAura Contact & Automated Email API",
      timestamp: new Date()
    })
  ).setMimeType(ContentService.MimeType.JSON);
}

// ==========================================================================
// EMAIL AUTOMATION FUNCTIONS & RESPONSIVE HTML TEMPLATES
// ==========================================================================

/**
 * Send Colorful Confirmation Email to Client
 */
function sendClientConfirmationEmail(data) {
  var subject = "✨ Thank you for contacting FashionAura! We've received your inquiry";
  var htmlTemplate = getClientEmailHTML(data);

  MailApp.sendEmail({
    to: data.email,
    subject: subject,
    htmlBody: htmlTemplate
  });
}

/**
 * Send Detailed Notification Email to Store Owner
 */
function sendOwnerNotificationEmail(data) {
  var recipient = (STORE_OWNER_EMAIL && STORE_OWNER_EMAIL !== "storeowner@fashionaura.com") 
    ? STORE_OWNER_EMAIL 
    : Session.getActiveUser().getEmail(); // Fallback to Script Owner's Email

  var subject = "🔔 New Customer Inquiry from " + data.name + " - FashionAura Management";
  var htmlTemplate = getOwnerEmailHTML(data);

  MailApp.sendEmail({
    to: recipient,
    subject: subject,
    htmlBody: htmlTemplate
  });
}

/**
 * CLIENT EMAIL HTML TEMPLATE (Responsive, Colorful, Luxury Aesthetic)
 */
function getClientEmailHTML(data) {
  return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>FashionAura Inquiry Confirmation</title>
</head>
<body style="margin:0; padding:0; background-color:#FAF8F5; font-family:'Helvetica Neue', Helvetica, Arial, sans-serif; color:#1A1E29;">
  <table border="0" cellpadding="0" cellspacing="0" width="100%" style="table-layout:fixed; background-color:#FAF8F5; padding: 40px 10px;">
    <tr>
      <td align="center">
        <!-- Main Container Card -->
        <table border="0" cellpadding="0" cellspacing="0" width="100%" style="max-width:600px; background-color:#FFFFFF; border-radius:20px; overflow:hidden; box-shadow:0 10px 30px rgba(0,0,0,0.06); border:1px solid #EAE6DF;">
          
          <!-- Header Banner with Gradient -->
          <tr>
            <td align="center" style="background: linear-gradient(135deg, #5B8DEF 0%, #7B68EE 100%); padding: 40px 30px; text-align:center;">
              <table border="0" cellpadding="0" cellspacing="0">
                <tr>
                  <td style="background-color:#FFFFFF; width:48px; height:48px; border-radius:14px; text-align:center; vertical-align:middle; font-size:24px; font-weight:bold; color:#7B68EE;">
                    👑
                  </td>
                  <td style="padding-left:14px; font-size:28px; font-weight:800; color:#FFFFFF; letter-spacing:-0.5px;">
                    Fashion<span style="color:#FFC857;">Aura</span>
                  </td>
                </tr>
              </table>
              <p style="color:#EBF4FF; font-size:14px; margin-top:10px; margin-bottom:0; letter-spacing:1px; text-transform:uppercase; font-weight:600;">
                Redefining Contemporary Elegance
              </p>
            </td>
          </tr>

          <!-- Body Content -->
          <tr>
            <td style="padding: 40px 35px;">
              <h2 style="font-size:22px; font-weight:700; color:#1A1E29; margin-top:0; margin-bottom:12px;">
                Dear ${data.name},
              </h2>
              <p style="font-size:15px; line-height:1.6; color:#5A6578; margin-top:0; margin-bottom:24px;">
                Thank you for reaching out to the <strong>FashionAura Personal Stylist Concierge</strong>. We have successfully received your inquiry and our team is already reviewing your request.
              </p>

              <!-- Submission Summary Box -->
              <table border="0" cellpadding="0" cellspacing="0" width="100%" style="background-color:#F8F6F2; border-radius:14px; border:1px solid #EBE7E0; padding:20px; margin-bottom:28px;">
                <tr>
                  <td style="padding-bottom:12px; border-bottom:1px dashed #DDD8CE; font-size:14px; font-weight:700; color:#7B68EE;">
                    📋 Your Submission Details
                  </td>
                </tr>
                <tr>
                  <td style="padding-top:14px;">
                    <table border="0" cellpadding="0" cellspacing="0" width="100%" style="font-size:14px; line-height:1.6; color:#1A1E29;">
                      <tr>
                        <td width="35%" style="color:#8E99A8; font-weight:500; padding:4px 0;">Reference Date:</td>
                        <td style="font-weight:600; padding:4px 0;">${data.timestamp}</td>
                      </tr>
                      <tr>
                        <td style="color:#8E99A8; font-weight:500; padding:4px 0;">Mobile Number:</td>
                        <td style="font-weight:600; padding:4px 0;">${data.mobile}</td>
                      </tr>
                      <tr>
                        <td style="color:#8E99A8; font-weight:500; padding:4px 0;">Address:</td>
                        <td style="font-weight:600; padding:4px 0;">${data.address}</td>
                      </tr>
                      <tr>
                        <td style="color:#8E99A8; font-weight:500; padding:4px 0; vertical-align:top;">Message:</td>
                        <td style="font-weight:500; color:#4A5568; padding:4px 0; font-style:italic;">"${data.message}"</td>
                      </tr>
                    </table>
                  </td>
                </tr>
              </table>

              <!-- Response Time Badge -->
              <table border="0" cellpadding="0" cellspacing="0" width="100%" style="margin-bottom:28px;">
                <tr>
                  <td align="center" style="background-color:#F3F0FF; border-radius:12px; padding:12px 20px; color:#7B68EE; font-size:13px; font-weight:600;">
                    ⚡ Expected Response Time: Within 2 to 4 Hours
                  </td>
                </tr>
              </table>

              <!-- Call to Action Button -->
              <table border="0" cellpadding="0" cellspacing="0" width="100%">
                <tr>
                  <td align="center">
                    <a href="${WEBSITE_URL}" target="_blank" style="display:inline-block; background: linear-gradient(135deg, #FF7A59 0%, #FFC857 100%); color:#FFFFFF; text-decoration:none; padding:14px 32px; border-radius:50px; font-size:15px; font-weight:700; box-shadow:0 8px 20px rgba(255,122,89,0.35);">
                      Explore New Arrivals ➔
                    </a>
                  </td>
                </tr>
              </table>

            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td align="center" style="background-color:#12151E; padding:30px; text-align:center; color:#A0AEC0; font-size:12px;">
              <p style="margin:0 0 10px 0; font-size:14px; font-weight:700; color:#FFFFFF;">FashionAura Flagship Store</p>
              <p style="margin:0 0 14px 0; line-height:1.5;">
                5th Avenue, New York &bull; Regent Street, London &bull; Champs-Élysées, Paris
              </p>
              <p style="margin:0; color:#718096;">
                &copy; 2026 FashionAura Inc. All Rights Reserved.
              </p>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>
  `;
}

/**
 * STORE OWNER NOTIFICATION EMAIL HTML TEMPLATE (Professional Admin Layout)
 */
function getOwnerEmailHTML(data) {
  return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>New Customer Inquiry Alert</title>
</head>
<body style="margin:0; padding:0; background-color:#F4F6F8; font-family:'Helvetica Neue', Helvetica, Arial, sans-serif; color:#1A1E29;">
  <table border="0" cellpadding="0" cellspacing="0" width="100%" style="table-layout:fixed; background-color:#F4F6F8; padding: 40px 10px;">
    <tr>
      <td align="center">
        <!-- Admin Main Card -->
        <table border="0" cellpadding="0" cellspacing="0" width="100%" style="max-width:620px; background-color:#FFFFFF; border-radius:16px; overflow:hidden; box-shadow:0 8px 25px rgba(0,0,0,0.08); border:1px solid #E2E8F0;">
          
          <!-- Admin Header -->
          <tr>
            <td style="background-color:#1A1E29; padding: 25px 30px;">
              <table border="0" cellpadding="0" cellspacing="0" width="100%">
                <tr>
                  <td>
                    <span style="background-color:#FF7A59; color:#FFFFFF; font-size:11px; font-weight:800; padding:4px 10px; border-radius:50px; text-transform:uppercase; letter-spacing:1px;">
                      NEW INQUIRY ALERT
                    </span>
                    <h1 style="color:#FFFFFF; font-size:20px; font-weight:700; margin:10px 0 0 0;">
                      FashionAura Store Management
                    </h1>
                  </td>
                  <td align="right" style="color:#A0AEC0; font-size:12px;">
                    ${data.timestamp}
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Data Content -->
          <tr>
            <td style="padding: 30px;">
              <p style="font-size:15px; color:#4A5568; margin-top:0; margin-bottom:20px;">
                A new customer has submitted an inquiry through the website contact form and it has been recorded into Google Sheets.
              </p>

              <!-- Detailed Customer Table -->
              <table border="0" cellpadding="0" cellspacing="0" width="100%" style="border-collapse:collapse; background-color:#FAF8F5; border-radius:12px; overflow:hidden; border:1px solid #E2E8F0;">
                <tr style="border-bottom:1px solid #E2E8F0;">
                  <td style="padding:14px 18px; font-size:13px; font-weight:700; color:#5A6578; width:30%; background-color:#EDF2F7;">Client Name:</td>
                  <td style="padding:14px 18px; font-size:14px; font-weight:700; color:#1A1E29;">${data.name}</td>
                </tr>
                <tr style="border-bottom:1px solid #E2E8F0;">
                  <td style="padding:14px 18px; font-size:13px; font-weight:700; color:#5A6578; background-color:#EDF2F7;">Email Address:</td>
                  <td style="padding:14px 18px; font-size:14px; font-weight:600; color:#7B68EE;">
                    <a href="mailto:${data.email}" style="color:#7B68EE; text-decoration:none;">${data.email}</a>
                  </td>
                </tr>
                <tr style="border-bottom:1px solid #E2E8F0;">
                  <td style="padding:14px 18px; font-size:13px; font-weight:700; color:#5A6578; background-color:#EDF2F7;">Mobile Number:</td>
                  <td style="padding:14px 18px; font-size:14px; font-weight:600; color:#1A1E29;">${data.mobile}</td>
                </tr>
                <tr style="border-bottom:1px solid #E2E8F0;">
                  <td style="padding:14px 18px; font-size:13px; font-weight:700; color:#5A6578; background-color:#EDF2F7;">Address:</td>
                  <td style="padding:14px 18px; font-size:14px; color:#1A1E29;">${data.address}</td>
                </tr>
                <tr>
                  <td style="padding:14px 18px; font-size:13px; font-weight:700; color:#5A6578; background-color:#EDF2F7; vertical-align:top;">Message:</td>
                  <td style="padding:14px 18px; font-size:14px; color:#2D3748; line-height:1.6; font-style:italic;">
                    "${data.message}"
                  </td>
                </tr>
              </table>

              <!-- Quick Reply Action -->
              <table border="0" cellpadding="0" cellspacing="0" width="100%" style="margin-top:25px;">
                <tr>
                  <td align="center">
                    <a href="mailto:${data.email}?subject=RE:%20Your%20Inquiry%20to%20FashionAura" style="display:inline-block; background-color:#7B68EE; color:#FFFFFF; text-decoration:none; padding:12px 28px; border-radius:50px; font-size:14px; font-weight:700;">
                      ✉️ Reply Directly to ${data.name}
                    </a>
                  </td>
                </tr>
              </table>

            </td>
          </tr>

          <!-- Admin Footer -->
          <tr>
            <td align="center" style="background-color:#EDF2F7; padding:16px; font-size:12px; color:#718096; text-align:center;">
              Logged into Google Sheet tab <strong>Contact Submissions</strong> &bull; FashionAura Automation Engine
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>
  `;
}
