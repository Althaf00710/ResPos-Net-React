namespace ResServer.DTO.User
{
	public class UserViewDTO
	{
		public int Id { get; set; }
		public string Username { get; set; }
		public string Name { get; set; }
		public string Email { get; set; }
		public string Phone { get; set; }
		public DateTime JoinedOn { get; set; }
		public DateTime? LastLogin { get; set; }
		public bool ActiveNow { get; set; }
		public int RoleId { get; set; }
		public string RoleName { get; set; }
	}
}
