using System.ComponentModel.DataAnnotations.Schema;
using System.ComponentModel.DataAnnotations;
using System.Text.Json.Serialization;

namespace ResServer.Models
{
	public class DeliveryAddress
	{
		[Key]
		public int Id { get; set; }  // Primary key

		[Required]
		public int OrderId { get; set; }  // Foreign key to Order

		[ForeignKey("OrderId")]
		[JsonIgnore]
		public Order Order { get; set; }  // Navigation property for Order

		[Required]
		public int CustomerAddressId { get; set; }  // Foreign key to CustomerAddress

		[ForeignKey("CustomerAddressId")]
		[JsonIgnore]
		public CustomerAddress CustomerAddress { get; set; }
	}
}
