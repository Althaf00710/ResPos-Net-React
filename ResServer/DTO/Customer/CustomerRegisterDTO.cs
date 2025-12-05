using System.ComponentModel.DataAnnotations;

namespace ResServer.DTO.Customer
{
	public class CustomerRegisterDTO
	{
		[Required]
		[StringLength(100)]
		public string Name { get; set; }

		[Required]
		[StringLength(15)]
		public string Phonenumber { get; set; }

		[Required]
		[StringLength(100)]
		public string Email { get; set; }
	}
}
