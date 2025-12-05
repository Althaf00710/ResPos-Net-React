using System.ComponentModel;
using System.ComponentModel.DataAnnotations;

namespace ProductService.Models
{
    public class FoodItem
    {
        [Key]
        public int Id { get; set; }

        [Required]
        [StringLength(100)]
        public string Name { get; set; }

        [Required]
        [StringLength(200)]
        public string Description { get; set; }

        [Required]
        public decimal Price { get; set; }

        public decimal? SpecialPrice { get; set; }

        [Required]
        public bool Status { get; set; }

        [Required]
        public int Quantity { get; set; }

        [StringLength(200)]
        public string ImageURL { get; set; }

        public int SubcategoryId { get; set; }

        public SubCategory SubCategory { get; set; }

        [Required]
        public bool IsDeleted { get; set; }
    }
}
