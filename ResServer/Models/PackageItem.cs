using System.ComponentModel.DataAnnotations;

namespace ProductService.Models
{
    public class PackageItem
    {
        [Key]
        public int Id { get; set; }

        [Required]
        public int PackageId { get; set; }

        public Package Package { get; set; }

        [Required]
        public int FoodItemId { get; set; }

        public FoodItem FoodItem { get; set; }

        [Required]
        public int Quantity { get; set; }
    }
}
