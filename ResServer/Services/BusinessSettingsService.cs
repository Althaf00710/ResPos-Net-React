namespace ResServer.Services
{
	public class BusinessSettingsService
	{
		private readonly IConfiguration _configuration;
		private readonly IConfigurationSection _businessSettingsSection;

		public BusinessSettingsService(IConfiguration configuration)
		{
			_configuration = configuration;
			_businessSettingsSection = _configuration.GetSection("BusinessSettings");
		}

		// Get Open Hours for a specific day
		public string GetOpenHours(string dayOfWeek)
		{
			return _businessSettingsSection.GetSection("OpenHours")[dayOfWeek];
		}

		// Get all Open Hours
		public Dictionary<string, string> GetAllOpenHours()
		{
			return _businessSettingsSection.GetSection("OpenHours")
				.GetChildren()
				.ToDictionary(x => x.Key, x => x.Value);
		}

		// Get the Service Charge Percentage
		public decimal GetServiceChargePercentage()
		{
			return decimal.Parse(_businessSettingsSection["ServiceChargePercentage"]);
		}

		// Get the Delivery Charge Percentage
		public decimal GetDeliveryChargePercentage()
		{
			return decimal.Parse(_businessSettingsSection["DeliveryChargePercentage"]);
		}

		// Update Open Hours for a specific day
		public void UpdateOpenHours(string dayOfWeek, string newHours)
		{
			_businessSettingsSection.GetSection("OpenHours")[dayOfWeek] = newHours;
			SaveConfigurationChanges();
		}

		// Update the Service Charge Percentage
		public void UpdateServiceChargePercentage(decimal newPercentage)
		{
			_businessSettingsSection["ServiceChargePercentage"] = newPercentage.ToString();
			SaveConfigurationChanges();
		}

		// Update the Delivery Charge Percentage
		public void UpdateDeliveryChargePercentage(decimal newPercentage)
		{
			_businessSettingsSection["DeliveryChargePercentage"] = newPercentage.ToString();
			SaveConfigurationChanges();
		}

		// Save changes to the configuration file (if applicable)
		private void SaveConfigurationChanges()
		{
			// Implementation to save changes to the appsettings.json file, if needed.
			// This typically involves writing to the configuration file, which is
			// not supported directly by IConfiguration. This method is more conceptual
			// as changes to appsettings.json during runtime are generally not persisted
			// without custom logic.

			// For a real implementation, you may need to write changes to a database
			// or a custom settings file.
		}
	}
}
