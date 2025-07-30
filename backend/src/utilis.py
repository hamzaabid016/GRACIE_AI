import smtplib
from email.message import EmailMessage

def send_support_email(subject: str, body: str, to_email: str):
    EMAIL_ADDRESS = "support@endspace.com.au"
    EMAIL_PASSWORD = "okobqypaubgcalss"

    msg = EmailMessage()
    msg['Subject'] = subject
    msg['From'] = EMAIL_ADDRESS
    msg['To'] = to_email
    msg.set_content(body)

    with smtplib.SMTP("smtp.gmail.com", 587) as smtp:
        smtp.starttls()
        smtp.login(EMAIL_ADDRESS, EMAIL_PASSWORD)
        smtp.send_message(msg)