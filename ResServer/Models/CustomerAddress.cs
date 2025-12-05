using System.ComponentModel.DataAnnotations;
using System.Text.Json.Serialization;

namespace ResServer.Models
{
    public class CustomerAddress
    {
        [Key]
        public int Id { get; set; }  

        public int CustomerId { get; set; }

        [JsonIgnore]
        public Customer Customer { get; set; }

        public string AddressName { get; set; }

        [StringLength(10)]
        public string No { get; set; }

        [Required]
        [StringLength(200)]
        public string Street { get; set; }

        [Required]
        [StringLength(50)]
        public string City { get; set; }

    }
}
