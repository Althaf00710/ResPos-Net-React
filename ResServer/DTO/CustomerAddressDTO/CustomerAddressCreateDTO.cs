using System.ComponentModel.DataAnnotations;

namespace ResServer.DTO.CustomerAddressDTO
{
	public class CustomerAddressCreateDTO
	{
        public int CustomerId { get; set; }
        public string AddressName { get; set; }

		[StringLength(10)]
		public string No { get; set; }

		[Required]
		[StringLength(200)]
		public string Street { get; set; }

		[Required]
		[StringLength(50)]
		public string City { get; set; }
	}
}
