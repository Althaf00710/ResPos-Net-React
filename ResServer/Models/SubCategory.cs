using System.ComponentModel.DataAnnotations;

namespace ProductService.Models
{
    public class SubCategory
    {
        [Key]
        public int Id { get; set; }

        [Required]
        [StringLength(50)]
        public string Name { get; set; }

        [Required]
        public int CategoryId { get; set; }

        public Category Category { get; set; }

        public List<FoodItem> FoodItems { get; set; }

        [Required]
        public bool IsDeleted { get; set; }
    }
}
