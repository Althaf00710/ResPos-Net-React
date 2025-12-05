using System.ComponentModel.DataAnnotations;

namespace ResServer.Models
{
    public class BankAccount
    {
        [Key]
        public int Id { get; set; }  

        [Required]
        [StringLength(50)]
        public string BankName { get; set; }  

        [Required]
        [StringLength(20)]
        public string AccountNumber { get; set; }

        [Required]
        public bool IsDeleted { get; set; }
    }
}
