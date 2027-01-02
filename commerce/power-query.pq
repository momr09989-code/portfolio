let
    Source = Csv.Document(Web.Contents("https://momr09989-code.github.io/portfolio/commerce/daily_sales.csv"),
                          [Delimiter=",", Columns=5, Encoding=65001]),
    Headers = Table.PromoteHeaders(Source, [PromoteAllScalars=true]),
    Typed = Table.TransformColumnTypes(Headers, {{"day", type date}, {"city", type text},
                {"orders", Int64.Type}, {"refunded_egp", Int64.Type}, {"net_egp", Int64.Type}}, "en-US")
in
    Typed
