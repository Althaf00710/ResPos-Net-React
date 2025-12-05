using ResServer.DTO.CustomerAddressDTO;
using ResServer.DTO.Order;

namespace ResServer.DTO.Customer
{
	public class CustomerViewDTO
	{
		public int Id { get; set; }

		public string Name { get; set; }

		public string Phonenumber { get; set; }

		public string Email { get; set; }

		public List<CustomerAddressViewDTO> Addresses { get; set; }

		public List<OrderViewDTO> Orders { get; set; }
	}
}
