using ResServer.DTO.OrderItem;
using ResServer.Models;

namespace ResServer.DTO.Order
{
	public class OrderViewDTO
	{
		public int Id { get; set; }

		public DateTime OrderDate { get; set; }

        public string OrderIdentifier { get; set; }

        public decimal TotalAmount { get; set; }

        public OrderMethod OrderMethod { get; set; }

        public OrderType OrderType { get; set; }

        public string Status { get; set; }

        public List<OrderItemDTO> OrderItems { get; set; }
    }
}
