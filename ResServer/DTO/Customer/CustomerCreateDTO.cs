using System.ComponentModel.DataAnnotations;
using ResServer.DTO.CustomerAddressDTO;

namespace ResServer.DTO.Customer
{
	public class CustomerCreateDTO
	{
		[Required]
		[StringLength(100)]
		public string Name { get; set; }

		[Required]
		[StringLength(15)]
		public string Phonenumber { get; set; }

		[Required]
		[EmailAddress]
		[StringLength(100)]
		public string Email { get; set; }

		public List<CustomerAddressCreateDTO> Addresses { get; set; }
	}
}
