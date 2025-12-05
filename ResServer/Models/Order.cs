using System.ComponentModel.DataAnnotations;
using System.Text.Json.Serialization;

namespace ResServer.Models
{
    public class Order
    {
		[Key]
		public int Id { get; set; }  // Primary key

		[Required]
		[StringLength(20)]
		public string OrderIdentifier { get; set; }  // Human-readable order ID for staff and bills

		[Required]
		public DateTime OrderDate { get; set; }

		[Required]
		public int CustomerId { get; set; }

		[JsonIgnore]
		public Customer Customer { get; set; }

		[JsonIgnore]
		public List<OrderItem> OrderItems { get; set; }

		[Required]
		[Range(0, double.MaxValue)]
		public decimal Cash { get; set; }

		[Required]
		[Range(0, double.MaxValue)]
		public decimal Card { get; set; }

		[Required]
		[Range(0, double.MaxValue)]
		public decimal Deposit { get; set; }

		[Required]
		[StringLength(50)]
		public string Status { get; set; }

		[StringLength(250)]
		public string? Notice { get; set; }

		[Required]
		public OrderType OrderType { get; set; }

		[Required]
		public OrderMethod OrderMethod { get; set; }

		[Required]
		[Range(0, double.MaxValue)]
		public decimal SubTotal { get; set; }

		[Required]
		[Range(0, 1)]
		public decimal? ServiceCharge { get; set; }

		[Range(0, double.MaxValue)]
		public decimal? DeliveryFee { get; set; }

        [JsonIgnore]
        public DeliveryAddress DeliveryAddress { get; set; }
    }

    public enum OrderType
    {
        Delivery,
        TakeAway,
        DineIn
    }

    public enum OrderMethod
    {
        InStore,
        Web
    }
}
