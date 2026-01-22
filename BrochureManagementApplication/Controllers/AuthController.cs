//using AuthApplication.Helpers;
using AuthApplication.Models;
using AuthApplication.Services;
using Microsoft.AspNetCore.Hosting.Server;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Data.SqlClient;
using Microsoft.EntityFrameworkCore;
using Microsoft.IdentityModel.Tokens;
using System;
using System.Collections.Generic;
using System.IdentityModel.Tokens.Jwt;
using System.IO;   
using System.Linq;
using System.Security.Claims;   
using System.Security.Cryptography;
using System.Text;
using System.Threading.Tasks;
using System.Threading.Tasks;
using WarehouseManagementSystem.DbContexts;
using static AuthApplication.Services.AuthService;

namespace AuthApplication.Controllers
{
    [ApiController]
    [Route("api/AuthController")]
    public class AuthController : Controller
    {
        private readonly IConfiguration _configuration;
        private readonly AppDbContext _dbContext;
        private readonly AuthService _authService;


        public AuthController(IConfiguration configuration, AppDbContext dbContext, AuthService authService)
        {
            _configuration = configuration;
            _authService = authService;
            _dbContext = dbContext;

        }

        [HttpPost("token")]
        public async Task<IActionResult> GetToken(LoginModel loginModel)
        {
            try
            {
                var authenticationResult = await _authService.GetToken(loginModel);
                if (authenticationResult != null)
                {
                    return Json(new { success = "success", message = "You have successfully logged in", data = authenticationResult });
                }
                else
                {
                    return Json(new { success = "error", message = "The user name or password is incorrect" });
                }
            }
            catch (Exception ex)
            {
                string error = ex.Message;
                return Json(new { success = "error", message = ex.Message });
            }
        }

        //[HttpGet("getErrorLog")]
        //public ActionResult<List<ErrorLogEntry>> GetErrorLog()
        //{
        //    var errorLogs = _authService.GetErrorLog();
        //    return Ok(errorLogs);
        //}

        //[HttpGet("getLoginLogs")]
        //public ActionResult<List<LoginLogEntry>> GetLoginLogs()
        //{
        //    var loginLogs = _authService.GetLoginLogs();
        //    return Ok(loginLogs);
        //}

        //[HttpGet("BackupDatabase")]
        //public async Task<IActionResult> BackupDatabase()
        //{
        //    try
        //    {
        //        var connectionString = _configuration.GetConnectionString("myconn");
        //        var builder = new SqlConnectionStringBuilder(connectionString);
        //        var databaseName = builder.InitialCatalog;


        //        var projectDirectory = Directory.GetCurrentDirectory();
        //        var backupDirectory = Path.Combine(projectDirectory, "DbBackUp");

        //        var backupPath = Path.Combine(backupDirectory, $"{databaseName}_{DateTime.Now:yyyyMMdd_HHmmss}.bak");
        //        if (!Directory.Exists(Path.GetDirectoryName(backupPath)))

        //        {

        //            Directory.CreateDirectory(Path.GetDirectoryName(backupPath));

        //        }

        //        var backupQuery = $@"
        //                    BACKUP DATABASE [{databaseName}]
        //                    TO DISK = N'{backupPath}'
        //                    WITH FORMAT, INIT,
        //                    NAME = N'{databaseName}-Full Database Backup';";
        //        var result = await Task.Run(() =>
        //        {
        //            using (var connection = new SqlConnection(connectionString))
        //            {
        //                using (var command = new SqlCommand(backupQuery, connection))
        //                {
        //                    connection.Open();
        //                    command.ExecuteNonQuery();
        //                }
        //            }

        //            return Ok(new
        //            {
        //                success = true,
        //                Message = "Database backup created successfully.",
        //                Path = backupPath
        //            });
        //        });

        //        return Ok(result);
        //    }
        //    catch (Exception ex)
        //    {
        //        return Ok(new
        //        {
        //            success = false,
        //            Message = "Error during backup.",
        //            Error = ex.Message
        //        });
        //    }
        //}

        //[HttpGet("GenerateSqlScript")]
        //public async Task<IActionResult> GenerateSqlScript()
        //{
        //    try
        //    {
        //        var connectionString = _configuration.GetConnectionString("myconn");
        //        var builder = new SqlConnectionStringBuilder(connectionString);
        //        var databaseName = builder.InitialCatalog;

        //        var connection = new SqlConnection(connectionString);
        //        var serverConnection = new ServerConnection(connection);
        //        var server = new Server(serverConnection);
        //        var database = server.Databases[databaseName];

        //        var scriptOptions = new ScriptingOptions
        //        {
        //            ScriptDrops = false,
        //            IncludeHeaders = true,
        //            SchemaQualify = true,
        //            ScriptSchema = true,
        //            ScriptData = true,     // ✅ include INSERT statements
        //            Indexes = true,
        //            Triggers = true,
        //            DriAll = true,
        //            NoCommandTerminator = false,
        //            ToFileOnly = false
        //        };

        //        var scripter = new Scripter(server)
        //        {
        //            Options = scriptOptions
        //        };

        //        var projectDirectory = Directory.GetCurrentDirectory();
        //        var backupDirectory = Path.Combine(projectDirectory, "DbBackUp");
        //        Directory.CreateDirectory(backupDirectory);

        //        var scriptPath = Path.Combine(backupDirectory, $"{databaseName}_{DateTime.Now:yyyyMMdd_HHmmss}.sql");

        //        using (var writer = new StreamWriter(scriptPath))
        //        {
        //            foreach (Table table in database.Tables)
        //            {
        //                if (!table.IsSystemObject)
        //                {
        //                    // ✅ Use Scripter to get schema + data
        //                    var scripts = scripter.EnumScript(new Urn[] { table.Urn });
        //                    foreach (string script in scripts)
        //                    {
        //                        await writer.WriteLineAsync(script);
        //                        await writer.WriteLineAsync("GO\n");
        //                    }
        //                }
        //            }
        //        }

        //        return Ok(new
        //        {
        //            success = true,
        //            message = "SQL script with schema and data generated successfully.",
        //            path = scriptPath
        //        });
        //    }
        //    catch (Exception ex)
        //    {
        //        return Ok(new
        //        {
        //            success = false,
        //            message = "Error while generating SQL script.",   
        //            error = ex.Message
        //        });
        //    }
        //}


        //[HttpPost("getUsersDataInExcel")]
        //public async Task<IActionResult> getUsersDataInExcel(string clientId)
        //{
        //    try
        //    {
        //        var checkclientid = await _dbContext.Clients
        //            .FirstOrDefaultAsync(x => x.Id == clientId);

        //        if (checkclientid == null)
        //        {
        //            return Ok(new { success = false, message = "Client Id does not exist" });
        //        }

        //        //var categoryMaster = await _dbContext.CategoryMaster.ToListAsync();

        //        // Fetch users with roles first (without Split in SQL)
        //        var rawUsers = await (from users in _dbContext.Users
        //                              join urole in _dbContext.UserRoleMaps
        //                                  on users.UserID equals urole.UserID
        //                              join role in _dbContext.Roles
        //                                  on urole.RoleID equals role.RoleID
        //                              select new
        //                              {
        //                                  users.UserID,
        //                                  users.Email,
        //                                  users.Password,
        //                                  //users.CategoryId,
        //                                  role.RoleName
        //                              }).Distinct().ToListAsync();

        //        // Process categories in-memory
        //        var forms = rawUsers.Select(u => new
        //        {
        //            userId = u.UserID.ToString(),
        //            userName = u.Email ?? string.Empty,
        //            roleName = u.RoleName,
        //            password = u.Password,
        //            //CategoryName = string.Join(", ",
        //            //    categoryMaster
        //            //        .Where(c => (u.CategoryId ?? "")
        //            //            .Split(',', StringSplitOptions.RemoveEmptyEntries)
        //            //            .Contains(c.Id.ToString()))
        //            //        .Select(c => c.CategoryName)
        //            //)
        //        }).ToList();

        //        if (forms.Count != 0)
        //        {
        //            using (var workbook = new ClosedXML.Excel.XLWorkbook())
        //            {
        //                var worksheet = workbook.Worksheets.Add("User Details");

        //                // Add Headers
        //                worksheet.Cell(1, 1).Value = "S.No";
        //                worksheet.Cell(1, 2).Value = "UserId";
        //                worksheet.Cell(1, 3).Value = "Email/UserName";
        //                worksheet.Cell(1, 4).Value = "Role";
        //                worksheet.Cell(1, 5).Value = "Password";
        //                worksheet.Cell(1, 6).Value = "Category";

        //                worksheet.Range("A1:F1").Style.Font.Bold = true;

        //                // Insert Data
        //                int row = 2;
        //                int serialNumber = 1;

        //                foreach (var item in forms)
        //                {
        //                    worksheet.Cell(row, 1).Value = serialNumber++;
        //                    worksheet.Cell(row, 2).Value = item.userId;
        //                    worksheet.Cell(row, 3).Value = item.userName;
        //                    worksheet.Cell(row, 4).Value = item.roleName;
        //                    worksheet.Cell(row, 5).Value = Decrypt(item.password, true);
        //                    worksheet.Cell(row, 6).Value = item.CategoryName;
        //                    row++;
        //                }

        //                using (var stream = new MemoryStream())
        //                {
        //                    workbook.SaveAs(stream);
        //                    var content = stream.ToArray();
        //                    return File(content,
        //                        "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
        //                        $"Users.xlsx");
        //                }
        //            }
        //        }

        //        return Ok(new { success = false, message = "No users found for this client", data = forms });
        //    }
        //    catch (Exception ex)
        //    {
        //        return Ok(new { success = false, message = ex.Message });
        //    }
        //}
    }
}

