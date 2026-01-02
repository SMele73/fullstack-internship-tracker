import { useEffect, useMemo, useState } from "react";
import {
    Box,
    Button,
    Card,
    CardContent, Chip,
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
    company: Company;
};

type Application = {
    id: number;
   dateApplied: string;
    status: string;
    role: Role;
};

const STATUSES = ["APPLIED", "OA", "PHONE", "ONSITE", "OFFER", "REJECTED", "WITHDRAWN"] as const;

export default function Applications() {
    const [roles, setRoles] = useState<Role[]>([]);
    const [selectedRoleId, setSelectedRoleId] = useState<number | null>(null);

    const [apps, setApps] = useState<Application[]>([]);
    const [dateApplied, setDateApplied] = useState(() => new Date().toISOString().slice(0, 10));
    const [status, setStatus] = useState<(typeof STATUSES)[number]>("APPLIED");

    const canSubmit = useMemo(() => selectedRoleId !== null && dateApplied.trim().length > 0, [selectedRoleId, dateApplied]);

    async function loadRoles() {
        const res = await fetch("/api/roles");
        const data = (await res.json()) as Role[];
        setRoles(data);
        if (data.length > 0 && selectedRoleId === null) {
            setSelectedRoleId(data[0].id);
        }
    }

    async function loadApplications(roleId?: number) {
        const url = roleId == null ? "/api/applications" : `/api/applications?roleId=${roleId}`;
        const res = await fetch(url);
        const data = (await res.json()) as Application[];
        setApps(data);
    }

    async function addApplication() {
        if (!canSubmit || selectedRoleId === null) return;

        const res = await fetch("/api/applications", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                roleId: selectedRoleId,
                dateApplied: dateApplied,
                status,
            }),
        });

        if (!res.ok) {
            const text = await res.text();
            alert(text || `Failed: HTTP ${res.status}`);
            return;
        }

        await loadApplications(selectedRoleId);
    }

    useEffect(() => {
        loadRoles().catch((e) => alert(`Roles load failed: ${e.message}`));
        loadApplications().catch((e) => alert(`Applications load failed: ${e.message}`));
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    useEffect(() => {
        if (typeof selectedRoleId === "number") {
            loadApplications(selectedRoleId).catch((e) => alert(`Applications load failed: ${e.message}`));
        }
    }, [selectedRoleId]);

    return (
        <Box sx={{ p: 3, maxWidth: 1100, mx: "auto" }}>
            <Typography variant="h4" sx={{ mb: 2 }}>
                Internship Tracker — Applications
            </Typography>

            <Card sx={{ mb: 2 }}>
                <CardContent>
                    <Stack spacing={2}>
                        <FormControl fullWidth>
                            <InputLabel id="role-label">Role</InputLabel>
                            <Select
                                labelId="role-label"
                                label="Role"
                                value={selectedRoleId ?? ""}
                                onChange={(e) => {
                                    const v = e.target.value;
                                    setSelectedRoleId(v === "" ? null : Number(v));
                                }}
                            >
                                <MenuItem value="" disabled>
                                    Select a role…
                                </MenuItem>
                                {roles.map((r) => (
                                    <MenuItem key={r.id} value={r.id}>
                                        {r.company?.name} — {r.title}
                                    </MenuItem>
                                ))}
                            </Select>
                        </FormControl>

                        <Stack direction="row" spacing={2}>
                            <TextField
                                label="Applied date"
                                type="date"
                                value={dateApplied}
                                onChange={(e) => setDateApplied(e.target.value)}
                                InputLabelProps={{ shrink: true }}
                                fullWidth
                            />

                            <FormControl fullWidth>
                                <InputLabel id="status-label">Status</InputLabel>
                                <Select
                                    labelId="status-label"
                                    label="Status"
                                    value={status}
                                    onChange={(e) => setStatus(e.target.value as any)}
                                >
                                    {STATUSES.map((s) => (
                                        <MenuItem key={s} value={s}>
                                            {s}
                                        </MenuItem>
                                    ))}
                                </Select>
                            </FormControl>

                            <Button variant="contained" onClick={addApplication} disabled={!canSubmit}>
                                Add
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
                                <TableCell>Role</TableCell>
                                <TableCell width={130}>Applied</TableCell>
                                <TableCell width={140}>Status</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {apps.map((a) => (
                                <TableRow key={a.id}>
                                    <TableCell>{a.id}</TableCell>
                                    <TableCell>{a.role?.company?.name ?? "—"}</TableCell>
                                    <TableCell>{a.role?.title ?? "—"}</TableCell>
                                    <TableCell>{a.dateApplied}</TableCell>
                                    {/*<Chip label={a.status} color="primary" size="small" />*/}
                                    <TableCell>{a.status}</TableCell>
                                </TableRow>
                            ))}
                            {apps.length === 0 && (
                                <TableRow>
                                    <TableCell colSpan={5}>No applications yet.</TableCell>
                                </TableRow>
                            )}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </Box>
    );
}
