function doPost(e) {
  var targetEmail = "gloriacloudco@gmail.com, skincare108@yahoo.com";
  
  // High-Contrast Luxury Colors
  var bgPage = "#FFFFFF";       // Outer email background (White)
  var bgCard = "#050505";       // Content card background (Deep Black)
  var textWhite = "#FFFFFF";    // Main font color (White)
  var brightYellow = "#FACC15"; // Accent font color (Bright Yellow)
  var borderDim = "rgba(255, 255, 255, 0.15)";
  
  var data;
  try {
    data = JSON.parse(e.postData.contents);
  } catch (err) {
    data = e.parameter;
  }
  
  var formType = data.form_type || "franchise";
  var customerEmail = data.personal_email || data.email || data.person_email || "";
  var customerName = data.personal_name || data.name || "Prospective Partner";

  // Data mapping
  var displayData = [];
  
  if (formType === "contact") {
    displayData = [
      { label: "Full Name", value: customerName },
      { label: "Email Address", value: customerEmail },
      { label: "Message", value: data.message }
    ];
  } else {
    displayData = [
      { label: "Full Name", value: customerName },
      { label: "Email Address", value: customerEmail },
      { label: "Desired Territory", value: data.desired_territory },
      { label: "Net Worth", value: data.net_worth },
      { label: "Liquid Capital", value: data.liquid_capital },
      { label: "Annual Income", value: data.annual_income },
      { label: "Current Company", value: data.current_company },
      { label: "Current Position", value: data.current_position },
      { label: "Signature", value: data.signature }
    ];
  }

  // Robust Table Row Helper
  function createRow(item) {
    if (!item.value) return "";
    return `
      <tr>
        <td style="padding: 20px 0; border-bottom: 1px solid ${borderDim}; width: 220px; vertical-align: top;">
          <div style="font-family: 'Montserrat', Helvetica, Arial, sans-serif; font-size: 13px; font-weight: 700; color: ${brightYellow}; text-transform: uppercase; letter-spacing: 1.5px;">${item.label}</div>
        </td>
        <td style="padding: 20px 0; border-bottom: 1px solid ${borderDim}; vertical-align: top;">
          <div style="font-family: 'Manrope', Helvetica, Arial, sans-serif; font-size: 17px; color: ${textWhite}; line-height: 1.5;">${item.value}</div>
        </td>
      </tr>
    `;
  }

  var tableContent = displayData.map(createRow).join("");

  // Header Styles
  var headerHtml = `
    <div style="background-color: ${bgCard}; border-bottom: 4px solid ${brightYellow}; padding: 45px 0; text-align: center;">
      <div style="font-family: 'Montserrat', Helvetica, Arial, sans-serif; font-size: 28px; font-weight: 700; color: ${textWhite}; letter-spacing: 6px; text-transform: uppercase; margin: 0;">SAHELI SPA</div>
      <div style="height: 1px; width: 50px; background-color: ${brightYellow}; margin: 18px auto;"></div>
    </div>
  `;

  // --- MERCHANT EMAIL ---
  var emailTitle = formType === "contact" ? "New Contact Message" : "New Application Received";
  var emailSubtitle = formType === "contact" ? "A new message has been submitted through the contact form." : "A new franchise inquiry has been submitted through the website.";
  
  var merchantHtml = `
    <div style="background-color: ${bgPage}; margin: 0; padding: 0; width: 100% !important;">
      <center style="width: 100%; background-color: ${bgPage}; padding: 50px 0;">
        <table border="0" cellpadding="0" cellspacing="0" width="650" style="background-color: ${bgCard}; border: 1px solid ${borderDim}; border-radius: 4px; overflow: hidden; box-shadow: 0 20px 50px rgba(0,0,0,0.5);">
          <tr>
            <td>
              ${headerHtml}
              <div style="padding: 60px 40px; text-align: center;">
                <h2 style="font-family: 'Playfair Display', Georgia, serif; font-size: 32px; color: ${textWhite}; font-style: italic; font-weight: 400; margin: 0 0 20px 0; text-align: center;">${emailTitle}</h2>
                <div style="font-family: 'Manrope', Arial, sans-serif; font-size: 17px; color: ${textWhite}; line-height: 1.6; margin-bottom: 45px; opacity: 0.8; text-align: center;">
                  ${emailSubtitle} Details are provided below:
                </div>
                
                <table border="0" cellpadding="0" cellspacing="0" width="100%" style="text-align: left;">
                  ${tableContent}
                </table>

                <div style="margin-top: 60px; padding: 35px; background-color: #000000; border-left: 3px solid ${brightYellow}; text-align: left;">
                  <div style="font-family: 'Montserrat', Arial, sans-serif; font-size: 13px; font-weight: 700; color: ${brightYellow}; text-transform: uppercase; letter-spacing: 2px; margin-bottom: 12px;">Action Required</div>
                  <div style="font-family: 'Manrope', Arial, sans-serif; font-size: 16px; color: ${textWhite}; line-height: 1.6; opacity: 0.8;">
                    ${formType === "contact" ? "Please review the message and respond to the customer at your earliest convenience." : "Please contact the applicant within 24-48 business hours to initiate the discovery phase."}
                  </div>
                </div>
              </div>
              <div style="background-color: #000000; padding: 35px; text-align: center; border-top: 1px solid ${borderDim};">
                <div style="font-family: 'Manrope', Arial, sans-serif; font-size: 13px; color: ${textWhite}; text-transform: uppercase; letter-spacing: 1.5px; opacity: 0.5;">
                  &copy; ${new Date().getFullYear()} Saheli Spa Portal | Confidential
                </div>
              </div>
            </td>
          </tr>
        </table>
      </center>
    </div>
  `;

  // --- CUSTOMER EMAIL (Only for Franchise) ---
  var customerHtml = `
    <div style="background-color: ${bgPage}; margin: 0; padding: 0; width: 100% !important;">
      <center style="width: 100%; background-color: ${bgPage}; padding: 50px 0;">
        <table border="0" cellpadding="0" cellspacing="0" width="650" style="background-color: ${bgCard}; border: 1px solid ${borderDim}; border-radius: 4px; overflow: hidden; box-shadow: 0 20px 50px rgba(0,0,0,0.5);">
          <tr>
            <td>
              ${headerHtml}
              <div style="padding: 70px 60px; text-align: center;">
                <h2 style="font-family: 'Playfair Display', Georgia, serif; font-size: 42px; color: ${textWhite}; font-style: italic; font-weight: 400; margin: 0 0 30px 0;">The Journey Begins</h2>
                <div style="font-family: 'Manrope', Arial, sans-serif; font-size: 20px; color: ${textWhite}; line-height: 1.8; margin-bottom: 45px; opacity: 0.9;">
                  Hello ${customerName},<br><br>
                  Thank you for your interest in joining Saheli Spa. We have received your franchise application and our development team is currently reviewing your information.
                </div>
                
                <div style="display: inline-block; padding: 22px 55px; background-color: ${brightYellow}; color: #000000; font-family: 'Montserrat', Arial, sans-serif; font-size: 15px; font-weight: 700; text-transform: uppercase; letter-spacing: 3px; border-radius: 2px;">
                  Application Under Review
                </div>

                <div style="margin-top: 60px; font-family: 'Manrope', Arial, sans-serif; font-size: 16px; color: ${textWhite}; line-height: 1.8; max-width: 480px; margin-left: auto; margin-right: auto; opacity: 0.6;">
                  A franchise consultant will be in touch with you shortly to discuss the next steps. In the meantime, feel free to explore our brand story further.
                </div>
              </div>
              <div style="background-color: #000000; padding: 50px 40px; text-align: center; border-top: 1px solid ${borderDim};">
                <div style="font-family: 'Montserrat', Arial, sans-serif; font-size: 13px; font-weight: 700; color: ${brightYellow}; text-transform: uppercase; letter-spacing: 2px; margin-bottom: 15px;">Redefining Beauty Together</div>
                <div style="font-family: 'Manrope', Arial, sans-serif; font-size: 13px; color: ${textWhite}; text-transform: uppercase; letter-spacing: 1.5px; opacity: 0.5;">
                  10890 Dartmouth Ave. #5, Denver, CO 80014
                </div>
              </div>
            </td>
          </tr>
        </table>
      </center>
    </div>
  `;

  try {
    var subject = formType === "contact" ? "NEW CONTACT FORM MESSAGE: " + customerName : "NEW FRANCHISE APPLICATION: " + customerName;
    
    MailApp.sendEmail({
      to: targetEmail,
      subject: subject,
      htmlBody: merchantHtml
    });
    
    // Only send customer confirmation if it's NOT a contact form
    if (formType !== "contact" && customerEmail) {
      MailApp.sendEmail({
        to: customerEmail,
        subject: "Your Saheli Spa Application Status",
        htmlBody: customerHtml
      });
    }
    
    return ContentService.createTextOutput(JSON.stringify({ "result": "success" }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (error) {
    return ContentService.createTextOutput(JSON.stringify({ "result": "error", "error": error.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
