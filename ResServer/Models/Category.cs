using System.ComponentModel.DataAnnotations;

namespace ProductService.Models
{
    public class Category
    {
        [Key]
        public int Id { get; set; }

        [Required]
        [StringLength(50)]
        public string Name { get; set; }

        public List<SubCategory> SubCategories { get; set; }

        [Required]
        public bool IsDeleted { get; set; }

    }
}
