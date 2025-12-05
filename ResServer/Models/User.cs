using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using System.Text.Json.Serialization;

namespace UserService.Models
{
    public class User
    {
        [Key]
        public int Id { get; set; }

        [Required]
        [StringLength(50)]
        public string Username { get; set; }

        [Required]
        [StringLength(500)]
        public string PasswordHash { get; set; }

        [Required]
        public int RoleId { get; set; }

        [ForeignKey("RoleId")]
        public Role Role { get; set; }

		[Required]
		[StringLength(100)]
		public string Name { get; set; }

		[StringLength(100)]
		[EmailAddress]
		public string Email { get; set; }

		[StringLength(15)]
		public string Phone { get; set; }

		[Required]
		public DateTime JoinedOn { get; set; }

		public DateTime? LastLogin { get; set; }

		[Required]
		public bool ActiveNow { get; set; }

		[Required]
        public bool IsDeleted { get; set; }

    }
}
