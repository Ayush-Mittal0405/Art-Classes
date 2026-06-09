import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

type Row = Record<string, unknown>;

export function DataTable({
  title,
  description,
  rows,
  columns,
}: {
  title: string;
  description: string;
  rows: Row[];
  columns: string[];
}) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              {columns.map((column) => (
                <TableHead key={column}>{column.replaceAll("_", " ")}</TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            {rows.map((row, index) => (
              <TableRow key={String(row.id ?? index)}>
                {columns.map((column) => (
                  <TableCell key={column}>{renderCell(row[column])}</TableCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}

function renderCell(value: unknown) {
  if (Array.isArray(value)) return value.join(", ");
  if (typeof value === "string" && ["new", "pending", "published", "resolved", "verified", "archived"].includes(value)) {
    return <Badge>{value}</Badge>;
  }
  if (typeof value === "string" && value.startsWith("http")) {
    return (
      <a href={value} target="_blank" rel="noreferrer" className="text-primary underline-offset-4 hover:underline">
        Open
      </a>
    );
  }
  if (value == null || value === "") return <span className="text-muted-foreground">-</span>;
  return String(value);
}
