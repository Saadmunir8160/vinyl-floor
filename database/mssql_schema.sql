-- Munir Ahmed Flooring Platform — Microsoft SQL Server (SSMS / T-SQL) Schema

IF OBJECT_ID('dbo.admin_users', 'U') IS NULL
BEGIN
    CREATE TABLE dbo.admin_users (
        id UNIQUEIDENTIFIER NOT NULL PRIMARY KEY DEFAULT NEWID(),
        email NVARCHAR(160) NOT NULL UNIQUE,
        password_hash NVARCHAR(256) NOT NULL,
        full_name NVARCHAR(120) NOT NULL,
        role NVARCHAR(40) NOT NULL DEFAULT 'admin',
        created_at DATETIMEOFFSET NOT NULL DEFAULT SYSDATETIMEOFFSET()
    );
END;
GO

IF OBJECT_ID('dbo.quote_requests', 'U') IS NULL
BEGIN
    CREATE TABLE dbo.quote_requests (
        id UNIQUEIDENTIFIER NOT NULL PRIMARY KEY DEFAULT NEWID(),
        full_name NVARCHAR(120) NOT NULL,
        company_name NVARCHAR(120) NULL,
        whatsapp_number NVARCHAR(25) NOT NULL,
        email NVARCHAR(160) NULL,
        city NVARCHAR(80) NOT NULL,
        service_type NVARCHAR(100) NOT NULL,
        project_area_sqm NVARCHAR(80) NOT NULL,
        project_location NVARCHAR(200) NULL,
        expected_start_date NVARCHAR(40) NULL,
        project_description NVARCHAR(2000) NULL,
        attachment_urls NVARCHAR(MAX) NULL, -- JSON array of file paths
        status NVARCHAR(30) NOT NULL DEFAULT 'New'
            CHECK (status IN ('New', 'Contacted', 'Quotation Sent', 'Approved', 'Rejected', 'Completed')),
        created_at DATETIMEOFFSET NOT NULL DEFAULT SYSDATETIMEOFFSET()
    );
END;
GO

IF OBJECT_ID('dbo.partner_inquiries', 'U') IS NULL
BEGIN
    CREATE TABLE dbo.partner_inquiries (
        id UNIQUEIDENTIFIER NOT NULL PRIMARY KEY DEFAULT NEWID(),
        contact_person NVARCHAR(120) NOT NULL,
        company_name NVARCHAR(120) NOT NULL,
        whatsapp_number NVARCHAR(25) NOT NULL,
        email NVARCHAR(160) NULL,
        city NVARCHAR(80) NOT NULL,
        business_type NVARCHAR(100) NOT NULL,
        message NVARCHAR(2000) NULL,
        status NVARCHAR(30) NOT NULL DEFAULT 'New'
            CHECK (status IN ('New', 'Contacted', 'Approved', 'Rejected')),
        created_at DATETIMEOFFSET NOT NULL DEFAULT SYSDATETIMEOFFSET()
    );
END;
GO

IF OBJECT_ID('dbo.contact_messages', 'U') IS NULL
BEGIN
    CREATE TABLE dbo.contact_messages (
        id UNIQUEIDENTIFIER NOT NULL PRIMARY KEY DEFAULT NEWID(),
        full_name NVARCHAR(120) NOT NULL,
        email NVARCHAR(160) NULL,
        whatsapp_number NVARCHAR(25) NOT NULL,
        subject NVARCHAR(160) NULL,
        message NVARCHAR(2000) NOT NULL,
        status NVARCHAR(30) NOT NULL DEFAULT 'New'
            CHECK (status IN ('New', 'Read', 'Replied')),
        created_at DATETIMEOFFSET NOT NULL DEFAULT SYSDATETIMEOFFSET()
    );
END;
GO
