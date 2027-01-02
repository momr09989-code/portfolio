# E-commerce orders lab

Run `python pipeline.py` with Python 3.10 or later and its standard library. This regenerates the three sample data files in this directory. Every order is synthetic and denominated in whole Egyptian pounds. For this example each order is either paid or fully refunded. No personal data is used.

- **Bronze** keeps the exported sample orders, including repeated rows.
- **Silver** keeps one row for each valid order. Missing amounts and conflicting versions are held for review.
- **Gold** aggregates the order count, refunds and net sales by day and city. The browser chart uses report.json. The SQL model runs in an in-memory SQLite database.

The generator checks row reconciliation, distinct valid orders and the final paid amount against the source. The fixture assumes valid IDs, dates, cities and statuses.

## Optional integration templates

These templates are separate from the local run. They have not been deployed or tested in Azure or Power BI.

1. Place orders.csv in the input subdirectory of an isolated ADLS Gen2 test folder named oe-commerce-lab. Use only a dedicated lab directory. The notebook replaces the bronze, review, silver and gold Delta folders on each run.
2. Import databricks.py into Azure Databricks. Configure storage access separately. The lake_root parameter takes the lab directory's abfss URI.
3. factory.json describes an Azure Data Factory pipeline. It expects a DatabricksLab linked service, the notebook_path and lake_root parameters. Compute and storage may incur charges.
4. For the checked local output, use power-query.pq in a blank Power BI query. Plot net_egp by day with a city slicer. This reads the public CSV fixture, independently of the optional cloud deployment.
