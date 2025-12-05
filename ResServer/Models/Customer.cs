using System.ComponentModel.DataAnnotations;

namespace ResServer.Models
{
    public class Customer
    {
        [Key]
        public int Id { get; set; }

        [Required]
        [StringLength(100)]
        public string Name { get; set; }

        [Required]
        [StringLength(15)]
        public string Phonenumber { get; set; }

        [Required]
        [StringLength(100)]
        public string Email { get; set; }

        public List<CustomerAddress> Addresses { get; set; }
        public List<Order> Orders { get; set; }


        
    }
}
