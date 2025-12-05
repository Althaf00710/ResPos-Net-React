using ResServer.Models;
using System.ComponentModel.DataAnnotations;

namespace ResServer.DTO.TransactionCategoryDTO
{
	public class TransactionCategoryCreateDTO
	{
		[Required]
		[StringLength(100)]
		public string Name { get; set; }

		[Required]
		public TransactionType TransactionType { get; set; }

		[StringLength(500)]
		public string? Description { get; set; }  // Optional 
	}
}
