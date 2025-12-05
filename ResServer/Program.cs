using System.Text.Json.Serialization;
using Microsoft.EntityFrameworkCore;
using ResServer.Services;

var builder = WebApplication.CreateBuilder(args);

// Add services to the container.
builder.Services.AddDbContext<Dbconfig>(options => options.UseSqlServer(builder.Configuration.GetConnectionString("ResPosDB")));
builder.Services.AddSingleton<BusinessSettingsService>();
builder.Services.AddSingleton<EmailService>();
builder.Services.AddHostedService<DailyBalanceUpdateService>();
builder.Services.AddMemoryCache();
builder.Services.AddControllers();

// Learn more about configuring Swagger/OpenAPI at https://aka.ms/aspnetcore/swashbuckle
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();


builder.Services.AddCors(options =>
{
	options.AddPolicy("AllowSpecificOrigins",
		builder =>
		{
			builder.WithOrigins("http://localhost:3000", "http://localhost:3001") 
				.AllowAnyHeader()
				.AllowAnyMethod()
				.AllowCredentials();
		});
});


var app = builder.Build();

// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

app.UseHttpsRedirection();
app.UseCors("AllowSpecificOrigins");
app.UseRouting();
app.UseEndpoints(endpoints =>
{
	endpoints.MapControllers();
});
app.UseAuthorization();

app.MapControllers();

app.Run();
