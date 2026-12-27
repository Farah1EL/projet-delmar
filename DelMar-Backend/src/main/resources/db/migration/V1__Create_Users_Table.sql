-- DelMar Auth: users table for Register / Login
-- SQL Server
-- This migration is safe if dbo.users already exists: it will not recreate it.
-- IMPORTANT: if an existing dbo.users table has different columns, compare it with
-- com.delmar.auth.entity.User before using this migration.

IF OBJECT_ID(N'dbo.users', N'U') IS NULL
BEGIN
    CREATE TABLE dbo.users (
        id BIGINT IDENTITY(1,1) NOT NULL
            CONSTRAINT PK_users PRIMARY KEY,
        full_name NVARCHAR(120) NOT NULL,
        email NVARCHAR(180) NOT NULL,
        password NVARCHAR(100) NOT NULL,
        phone NVARCHAR(30) NULL,
        created_at DATETIME2 NOT NULL
            CONSTRAINT DF_users_created_at DEFAULT SYSUTCDATETIME(),
        CONSTRAINT UQ_users_email UNIQUE (email)
    );
END;
GO
