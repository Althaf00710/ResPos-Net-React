using System.ComponentModel.DataAnnotations;

namespace ProductService.Models
{
    public class Package
    {
        [Key]
        public int Id { get; set; }

        [Required]
        [StringLength(100)]
        public string Name { get; set; }

        [StringLength(250)]
        public string Description { get; set; }

        [Required]
        public decimal Price { get; set; }

        [Required]
        [StringLength(100)]
        public string ImageURL { get; set; }

        public List<PackageItem> PackageItems { get; set; }

        [Required]
        public bool IsDeleted { get; set; } 

    }
}
