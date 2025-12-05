using System.ComponentModel.DataAnnotations;

namespace UserService.Models
{
    public class Role
    {
        [Key] 
        public int Id { get; set; }

        [Required]
        [StringLength(50)]
        public string Name { get; set; }

        [Required]
        public bool IsDeleted { get; set; } 

    }
}
