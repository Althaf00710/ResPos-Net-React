using ResServer.DTO.OrderItem;

namespace ResServer.DTO.Order
{
	public class OrderCustomerViewDTO
	{
		public string OrderIdentifier { get; set; }
		public DateTime OrderDate { get; set; }
		public List<OrderItemDTO> OrderItems { get; set; }
		public decimal Total { get; set; }  // Calculated Total (SubTotal + ServiceCharge + DeliveryFee)
		public string Status { get; set; }
		public string OrderType { get; set; }

	}
}
