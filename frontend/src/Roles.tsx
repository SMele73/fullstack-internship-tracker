import { useEffect, useMemo, useState } from "react";
import {
    Box,
    Button,
    Card,
    CardContent,
    Checkbox,
    FormControl,
    InputLabel,
    MenuItem,
    Select,
    Stack,
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableRow,
    TextField,
    Typography,
} from "@mui/material";

type Company = { id: number; name: string };

type Role = {
    id: number;
    title: string;
    location: string | null;
    remote: boolean | null;
    company: Company;
};

export default function Roles() {
    const [companies, setCompanies] = useState<Company[]>([]);
    const [selectedCompanyId, setSelectedCompanyId] = useState<number | null>(null);
    const [roles, setRoles] = useState<Role[]>([]);

    const [title, setTitle] = useState("");
    const [location, setLocation] = useState("");
    const [remote, setRemote] = useState(false);

    const canSubmit = useMemo(() => {
        return selectedCompanyId !== null && title.trim().length > 0;
    }, [selectedCompanyId, title]);

    async function loadCompanies() {
        const res = await fetch("/api/companies");
        const data = (await res.json()) as Company[];
        setCompanies(data);
        if (data.length > 0 && selectedCompanyId === null) {
            setSelectedCompanyId(data[0].id);
        }
    }

    async function loadRoles(companyId?: number) {
        const url =
            companyId == null ? "/api/roles" : `/api/roles?companyId=${companyId}`;
        const res = await fetch(url);
        const data = (await res.json()) as Role[];
        setRoles(data);
    }

    async function addRole() {
        if (!canSubmit) return;

        const res = await fetch("/api/roles", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                companyId: selectedCompanyId,
                title: title.trim(),
                location: location.trim() ? location.trim() : null,
                remote: remote,
            }),
        });

        if (!res.ok) {
            const text = await res.text();
            alert(text || `Failed: HTTP ${res.status}`);
            return;
        }

        setTitle("");
        setLocation("");
        setRemote(false);
        await loadRoles(typeof selectedCompanyId === "number" ? selectedCompanyId : undefined);
    }

    useEffect(() => {
        loadCompanies().catch((e) => alert(`Companies load failed: ${e.message}`));
        loadRoles().catch((e) => alert(`Roles load failed: ${e.message}`));
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    useEffect(() => {
        if (typeof selectedCompanyId === "number") {
            loadRoles(selectedCompanyId).catch((e) => alert(`Roles load failed: ${e.message}`));
        }
    }, [selectedCompanyId]);

    return (
        <Box sx={{ p: 3, maxWidth: 1000, mx: "auto" }}>
            <Typography variant="h4" sx={{ mb: 2 }}>
                Internship Tracker — Roles
            </Typography>

            <Card sx={{ mb: 2 }}>
                <CardContent>
                    <Stack spacing={2}>
                        <FormControl fullWidth>
                            <InputLabel id="company-label">Company</InputLabel>
                            <Select
                                labelId="company-label"
                                label="Company"
                                value={selectedCompanyId ?? ""}
                                onChange={(e) =>
                                    setSelectedCompanyId(Number(e.target.value)
                                    )
                                }
                            >
                                {companies.map((c) => (
                                    <MenuItem key={c.id} value={c.id}>
                                        {c.name}
                                    </MenuItem>
                                ))}
                                {companies.length === 0 && (
                                    <MenuItem value="" disabled>
                                        No companies yet — add one first
                                    </MenuItem>
                                )}
                            </Select>
                        </FormControl>

                        <TextField
                            label="Role title"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            fullWidth
                        />

                        <TextField
                            label="Location (optional)"
                            value={location}
                            onChange={(e) => setLocation(e.target.value)}
                            fullWidth
                        />

                        <Stack direction="row" spacing={2} alignItems="center">
                            <Checkbox
                                checked={remote}
                                onChange={(e) => setRemote(e.target.checked)}
                            />
                            <Typography>Remote</Typography>

                            <Box sx={{ flexGrow: 1 }} />

                            <Button variant="contained" onClick={addRole} disabled={!canSubmit}>
                                Add role
                            </Button>
                        </Stack>
                    </Stack>
                </CardContent>
            </Card>

            <Card>
                <CardContent>
                    <Table>
                        <TableHead>
                            <TableRow>
                                <TableCell width={80}>ID</TableCell>
                                <TableCell>Company</TableCell>
                                <TableCell>Title</TableCell>
                                <TableCell>Location</TableCell>
                                <TableCell width={90}>Remote</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {roles.map((r) => (
                                <TableRow key={r.id}>
                                    <TableCell>{r.id}</TableCell>
                                    <TableCell>{r.company?.name ?? "—"}</TableCell>
                                    <TableCell>{r.title}</TableCell>
                                    <TableCell>{r.location ?? "—"}</TableCell>
                                    <TableCell>
                                        {r.remote == null ? "—" : r.remote ? "Yes" : "No"}
                                    </TableCell>
                                </TableRow>
                            ))}
                            {roles.length === 0 && (
                                <TableRow>
                                    <TableCell colSpan={5}>No roles yet.</TableCell>
                                </TableRow>
                            )}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </Box>
    );
}
