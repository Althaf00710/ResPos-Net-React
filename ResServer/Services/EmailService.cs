using System;
using System.Net;
using System.Net.Mail;
using System.Threading.Tasks;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.Logging;

namespace ResServer.Services
{
	public class EmailService
	{
		private readonly string _smtpHost;
		private readonly int _smtpPort;
		private readonly string _smtpUsername;
		private readonly string _smtpPassword;
		private readonly string _fromEmail;
		private readonly ILogger<EmailService> _logger;

		public EmailService(IConfiguration configuration, ILogger<EmailService> logger)
		{
			_smtpHost = configuration["Smtp:Host"];
			_smtpPort = int.Parse(configuration["Smtp:Port"]);
			_smtpUsername = configuration["Smtp:Username"]; //kbcfoods@outlook.com
			_smtpPassword = configuration["Smtp:Password"]; //kbckbc123
			_fromEmail = configuration["Smtp:FromEmail"];
			_logger = logger;
		}

		public async Task SendEmailAsync(string toEmail, string subject, string body)
		{
			var mailMessage = new MailMessage(_fromEmail, toEmail)
			{
				Subject = subject,
				Body = body,
				IsBodyHtml = true 
			};

			using (var smtpClient = new SmtpClient(_smtpHost, _smtpPort)
			{
				Credentials = new NetworkCredential(_smtpUsername, _smtpPassword),
				EnableSsl = true
			})
			{
				try
				{
					// Send the email asynchronously
					await smtpClient.SendMailAsync(mailMessage);
					_logger.LogInformation($"Email sent to {toEmail} successfully.");
				}
				catch (SmtpException smtpEx)
				{
					// Log SMTP-specific exceptions
					_logger.LogError($"SMTP error occurred: {smtpEx.Message}");
					throw;
				}
				catch (Exception ex)
				{
					// Handle any other exceptions
					_logger.LogError($"Error sending email to {toEmail}: {ex.Message}");
					throw;
				}
			}
		}
	}
}
