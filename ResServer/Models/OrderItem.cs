using ProductService.Models;
using System.ComponentModel.DataAnnotations;
using System.Text.Json.Serialization;

namespace ResServer.Models
{
    public class OrderItem
    {
        [Key]
        public int OrderItemId { get; set; }  

        [Required]
        public int OrderId { get; set; }

        [JsonIgnore]
        public Order Order { get; set; }   

        [Required]
        public int FoodItemId { get; set; } 

        public FoodItem FoodItem { get; set; }  

        [Required]
        public int Quantity { get; set; }  

        [Required]
        public decimal Price { get; set; }  
    }
}
