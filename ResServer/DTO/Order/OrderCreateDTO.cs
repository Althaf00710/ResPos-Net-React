using ResServer.DTO.OrderItem;
using ResServer.Models;
using System.ComponentModel.DataAnnotations;

namespace ResServer.DTO.Order
{
	public class OrderCreateDTO
	{
		[Required]
		public int CustomerId { get; set; }

		public int CustomerAddressId { get; set; }

		[Required]
		[Range(0, double.MaxValue)]
		public decimal Cash { get; set; }  // Amount paid by cash

		[Required]
		[Range(0, double.MaxValue)]
		public decimal Card { get; set; }  // Amount paid by card

		[Required]
		[Range(0, double.MaxValue)]
		public decimal Deposit { get; set; }  // Amount paid by deposit

		[Required]
		[StringLength(50)]
		public string Status { get; set; }

		[StringLength(250)]
		public string? Notice { get; set; }

		[Required]
		public OrderType OrderType { get; set; }  // Enum for Delivery, TakeAway, DineIn

		[Required]
		public OrderMethod OrderMethod { get; set; } // Enum for InStore, Web

		[Required]
		[Range(0, double.MaxValue)]
		public decimal SubTotal { get; set; }

		[Required]
		[Range(0, 1)]
		public decimal? ServiceCharge { get; set; } // Percentage represented as a decimal (e.g., 0.075 for 7.5%)

		[Range(0, double.MaxValue)]
		public decimal? DeliveryFee { get; set; }

		[Required]
		public List<OrderItemCreateDTO> OrderItems { get; set; }
	}
}
