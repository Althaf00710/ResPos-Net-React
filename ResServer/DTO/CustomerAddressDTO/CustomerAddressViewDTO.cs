using System.ComponentModel.DataAnnotations;

namespace ResServer.DTO.CustomerAddressDTO
{
	public class CustomerAddressViewDTO
	{
        public int Id { get; set; }
        public string AddressName { get; set; }
        public string No { get; set; }
		public string Street { get; set; }
		public string City { get; set; }
	}
}
