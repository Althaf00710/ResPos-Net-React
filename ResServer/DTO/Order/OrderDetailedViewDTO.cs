using ResServer.DTO.OrderItem;

namespace ResServer.DTO.Order
{
	public class OrderDetailedViewDTO
	{
		public int Id { get; set; }

		public string OrderIdentifier { get; set; }

		public DateTime OrderDate { get; set; }

		public string CustomerName { get; set; }  // From Customer

		public string CustomerPhoneNumber { get; set; }  // From Customer

		public string CustomerEmail { get; set; }  // From Customer

		public List<OrderItemDTO> OrderItems { get; set; }  // List of ordered items

		public decimal SubTotal { get; set; }

		public decimal ServiceCharge { get; set; }

		public decimal? DeliveryFee { get; set; }

		public decimal Total { get; set; }  // Calculated Total (SubTotal + ServiceCharge + DeliveryFee)

		public string Status { get; set; }

		public string OrderType { get; set; }  // Delivery, TakeAway, DineIn

		public string OrderMethod { get; set; }  // InStore, Web

		public string? Notice { get; set; }  // Optional notice
	}
}
