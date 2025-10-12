import {
  Box,
  Container,
  Heading,
  Text,
  Image,
  Stack,
  List,
  ListItem,
  ListIcon,
  Table,
  Thead,
  Tbody,
  Tr,
  Th,
  Td,
  TableContainer,
  Divider,
  useColorModeValue,
} from "@chakra-ui/react";
import { CheckCircleIcon } from "@chakra-ui/icons";
import { useMemo } from "react";
import {
  flexRender,
  getCoreRowModel,
  useReactTable,
  createColumnHelper,
} from "@tanstack/react-table";
import NetworkDiagram from "../assets/NetworkDiagram.png";

// Glass card wrapper for Apple-like frosted look
function GlassCard({ children, ...props }) {
  const glassBg = useColorModeValue(
    "rgba(255,255,255,0.55)",
    "rgba(17,25,40,0.45)"
  );
  const glassBorder = useColorModeValue(
    "rgba(255,255,255,0.45)",
    "rgba(255,255,255,0.18)"
  );
  const shadow = useColorModeValue(
    "0 30px 60px -15px rgba(31, 38, 135, 0.25)",
    "0 25px 50px -20px rgba(0,0,0,0.55)"
  );

  return (
    <Box
      position="relative"
      bg={glassBg}
      border="1px solid"
      borderColor={glassBorder}
      borderRadius="2xl"
      p={{ base: 4, md: 6 }}
      backdropFilter="blur(22px) saturate(180%)"
      boxShadow={shadow}
      _before={{
        content: '""',
        position: "absolute",
        inset: 0,
        borderRadius: "inherit",
        bgGradient: "linear(to-b, rgba(255,255,255,0.35), rgba(255,255,255,0))",
        pointerEvents: "none",
      }}
      {...props}
    >
      {children}
    </Box>
  );
}

// Reusable DataTable component powered by TanStack Table and rendered with Chakra UI
function DataTable({ columns, data, caption }) {
  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  const glassBg = useColorModeValue(
    "rgba(255,255,255,0.55)",
    "rgba(17,25,40,0.45)"
  );
  const glassBorder = useColorModeValue(
    "rgba(255,255,255,0.45)",
    "rgba(255,255,255,0.18)"
  );

  return (
    <Box
      bg={glassBg}
      border="1px solid"
      borderColor={glassBorder}
      borderRadius="2xl"
      backdropFilter="blur(22px) saturate(180%)"
      boxShadow="0 25px 50px -20px rgba(0,0,0,0.45)"
      overflow="hidden"
      position="relative"
      _before={{
        content: '""',
        position: "absolute",
        inset: 0,
        borderRadius: "inherit",
        bgGradient: "linear(to-b, rgba(255,255,255,0.28), rgba(255,255,255,0))",
        pointerEvents: "none",
      }}
    >
      <TableContainer>
        <Table size="sm" variant="simple">
          {caption ? (
            <caption style={{ captionSide: "top", padding: "12px" }}>
              <Text fontWeight="semibold">{caption}</Text>
            </caption>
          ) : null}
          <Thead bg={useColorModeValue("rgba(255,255,255,0.35)", "rgba(255,255,255,0.06)")}> 
            {table.getHeaderGroups().map((hg) => (
              <Tr key={hg.id}>
                {hg.headers.map((header) => (
                  <Th key={header.id} whiteSpace="nowrap">
                    {header.isPlaceholder
                      ? null
                      : flexRender(
                          header.column.columnDef.header,
                          header.getContext()
                        )}
                  </Th>
                ))}
              </Tr>
            ))}
          </Thead>
          <Tbody>
            {table.getRowModel().rows.map((row) => (
              <Tr key={row.id}>
                {row.getVisibleCells().map((cell) => (
                  <Td key={cell.id}>
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </Td>
                ))}
              </Tr>
            ))}
          </Tbody>
        </Table>
      </TableContainer>
    </Box>
  );
}

const CampusNetworkStudy = () => {
  // 8. VLAN Design (Segment/Subnet/Description)
  const segmentData = useMemo(
    () => [
      { segment: "Public WAN", subnet: "Public /29", description: "Routed from ISP to Border Router & Firewall" },
      { segment: "DMZ", subnet: "192.168.18.0/24", description: "Web Server, Primary/Secondary DNS, RADIUS" },
      { segment: "Campus Aggregate", subnet: "10.100.0.0/16", description: "Base network for all campus VLANs" },
      { segment: "VLAN 2 — CIT & Library", subnet: "10.100.20.0/24", description: "APs in CIT and Library" },
      { segment: "VLAN 4 — Attendance", subnet: "10.100.4.0/23", description: "Department attendance systems (expanded /23)" },
      { segment: "VLAN 60 — Girls Hostel", subnet: "10.100.60.0/23", description: "Girls Hostel + Staff Quarter (expanded /23)" },
      { segment: "VLAN 70 — Masters Hostel", subnet: "10.100.70.0/24", description: "Masters Hostel APs" },
      { segment: "VLAN 80 — Dept Devices", subnet: "10.100.80.0/23", description: "Department PCs, printers, APs (expanded /23)" },
      { segment: "VLAN 51", subnet: "10.100.51.0/24", description: "Boys Hostel Block A — wired" },
      { segment: "VLAN 52", subnet: "10.100.52.0/24", description: "Boys Hostel Block B — wired + FSU AP" },
      { segment: "VLAN 53", subnet: "10.100.53.0/24", description: "Boys Hostel Block C — wired + Canteen AP" },
      { segment: "VLAN 56", subnet: "10.100.56.0/24", description: "Boys Hostel Block A — APs" },
      { segment: "VLAN 57", subnet: "10.100.57.0/24", description: "Boys Hostel Block B — APs" },
      { segment: "VLAN 58", subnet: "10.100.58.0/24", description: "Boys Hostel Block C — APs" },
      { segment: "Management VLAN", subnet: "10.100.95.0/24", description: "Network device management" },
    ],
    []
  );

  const segmentColumns = useMemo(() => {
    const helper = createColumnHelper();
    return [
      helper.accessor("segment", { header: "Segment" }),
      helper.accessor("subnet", { header: "Subnet" }),
      helper.accessor("description", { header: "Description" }),
    ];
  }, []);

  // Short VLAN usage table (VLAN ID / Name / Connected Devices)
  const vlanUsageData = useMemo(
    () => [
      { id: "20", name: "CIT/Library", devices: "APs" },
      { id: "4", name: "Attendance System", devices: "Department L3" },
      { id: "60", name: "Girls Hostel", devices: "AP + Staff Quarter" },
      { id: "70", name: "Masters Hostel", devices: "APs" },
      { id: "80", name: "Department Devices", devices: "Department L3" },
      { id: "51–53", name: "Boys Hostel Wired LAN", devices: "Blocks A, B, C" },
      { id: "56–58", name: "Boys Hostel APs", devices: "Blocks A, B, C" },
      { id: "DMZ", name: "Servers + RADIUS", devices: "Web, DNS, AAA" },
    ],
    []
  );

  const vlanUsageColumns = useMemo(() => {
    const helper = createColumnHelper();
    return [
      helper.accessor("id", { header: "VLAN ID" }),
      helper.accessor("name", { header: "Name/Usage" }),
      helper.accessor("devices", { header: "Connected Devices" }),
    ];
  }, []);

  // Detailed VLAN table (ID, Name, Subnet, Notes)
  const vlanDetailedData = useMemo(
    () => [
      { id: 20, name: "CIT & Library", subnet: "10.100.20.0/24", notes: "AP’s in CIT & Library" },
      { id: 4, name: "Attendance System (Dept)", subnet: "10.100.4.0/23", notes: "Attendance servers/devices across departments — /23 gives ~510 hosts" },
      { id: 6, name: "Girls Hostel & Staff Quarter", subnet: "10.100.60.0/23", notes: "Girls hostel devices and staff-quarter upstairs — /23 for growth" },
      { id: 7, name: "Masters Hostel", subnet: "10.100.70.0/24", notes: "Masters hostel AP’s" },
      { id: 8, name: "Department Devices", subnet: "10.100.80.0/23", notes: "Department PCs, printers, AP’s — aggregated (/23)" },
      { id: 51, name: "Boys Hostel Wired LAN Block A", subnet: "10.100.51.0/24", notes: "Block A wired" },
      { id: 52, name: "Boys Hostel Wired LAN Block B", subnet: "10.100.52.0/24", notes: "Block B wired + FSU AP" },
      { id: 53, name: "Boys Hostel Wired LAN Block C", subnet: "10.100.53.0/24", notes: "Block C wired + Canteen AP" },
      { id: 56, name: "Boys Hostel Wireless AP Block A", subnet: "10.100.56.0/24", notes: "Block A AP" },
      { id: 57, name: "Boys Hostel Wireless AP Block B", subnet: "10.100.57.0/24", notes: "Block B AP" },
      { id: 58, name: "Boys Hostel Wireless AP Block C", subnet: "10.100.58.0/24", notes: "Block C AP" },
      { id: "DMZ", name: "Servers + RADIUS", subnet: "192.168.18.0/24", notes: "Web, DNS, RADIUS (static IP’s)" },
      { id: 95, name: "Management", subnet: "10.100.95.0/24", notes: "Switch/router management" },
    ],
    []
  );

  const vlanDetailedColumns = useMemo(() => {
    const helper = createColumnHelper();
    return [
      helper.accessor("id", { header: "VLAN ID" }),
      helper.accessor("name", { header: "Name / Usage" }),
      helper.accessor("subnet", { header: "Subnet" }),
      helper.accessor("notes", { header: "Connected devices / notes" }),
    ];
  }, []);

  const pageBg = useColorModeValue(
    "radial-gradient(1200px 600px at 50% -10%, rgba(255,255,255,0.65), rgba(255,255,255,0)) , linear-gradient(135deg, #e6efff 0%, #f7f9fc 45%, #eef2ff 100%)",
    "radial-gradient(1000px 500px at 50% -10%, rgba(255,255,255,0.08), rgba(255,255,255,0)) , linear-gradient(135deg, #0b1020 0%, #0f172a 45%, #111827 100%)"
  );

  return (
    <Box as="main" py={{ base: 8, md: 12 }} px={{ base: 4, md: 8 }} bg={pageBg}>
      <Container maxW="6xl">
        {/* Hero Section with Diagram */}
        <Stack spacing={6} align="center" textAlign="center" mb={10}>
          <Heading as="h1" size={{ base: "lg", md: "xl" }}>
            Pulchowk Campus Network Study
          </Heading>
          <Text fontSize={{ base: "md", md: "lg" }} color={useColorModeValue("gray.700", "gray.300")}>
            A comprehensive study of Campus Network connecting academic departments, hostels, administrative
            services, and a dedicated server DMZ — designed with hierarchical layers and VLAN segmentation.
          </Text>
          <GlassCard w={{ base: "100%", md: "85%" }} p={0} borderRadius="3xl">
            <Image src={NetworkDiagram} alt="Pulchowk Campus Network Diagram" width="100%" objectFit="contain" />
          </GlassCard>
          <Text fontSize="sm" color={useColorModeValue("gray.600", "gray.400")}>Figure 1: Pulchowk Campus Network Diagram</Text>
        </Stack>

        {/* 1. Introduction */}
        <GlassCard mb={8}>
          <Heading size="md" mb={3}>1. Introduction</Heading>
          <Text color={useColorModeValue("gray.700", "gray.300")}
            fontSize={{ base: "sm", md: "md" }}>
            Pulchowk Campus, a premier engineering institution under Tribhuvan University, relies on a robust,
            secure, and scalable network to serve its diverse user base. The campus network supports academic
            departments, administrative operations, residential areas, and server-based applications. Specifically,
            it serves academic users, centralized servers, and residential users across Boys Hostel, Girls Hostel,
            Masters Hostel, and Staff Quarters.
          </Text>
          <Text mt={3} color={useColorModeValue("gray.700", "gray.300")} fontSize={{ base: "sm", md: "md" }}>
            This case study outlines the network infrastructure, highlighting its hierarchical design, VLAN
            segmentation, firewall policies, server placement, and key recommendations for further enhancements.
          </Text>
        </GlassCard>

        {/* 2. Network Overview */}
        <GlassCard mb={8}>
          <Heading size="md" mb={3}>2. Network Overview</Heading>
          <Text color={useColorModeValue("gray.700", "gray.300")}
            fontSize={{ base: "sm", md: "md" }}>
            The campus uses an aggregated private address space of 10.100.0.0/16 as the base network. This /16 block
            is subdivided into smaller /23 and /24 subnets for individual VLANs (for example, 10.100.20.0/24 for CIT
            Library, 10.100.60.0/23 for Girls Hostel), enabling simple aggregation and room for future growth.
            The network is designed using a hierarchical model to ensure scalability, reliability, and efficient management.
          </Text>

          <Heading size="sm" mt={4} mb={2}>2.1 Core Layer</Heading>
          <Text color={useColorModeValue("gray.700", "gray.300")} fontSize={{ base: "sm", md: "md" }}>
            A centralized Layer 3 (L3) switch handles high-speed routing and inter-VLAN traffic, connecting all
            distribution switches and ensuring optimal data flow between segments. Redundancy minimizes downtime.
          </Text>

          <Heading size="sm" mt={4} mb={2}>2.2 Distribution/Access Layer</Heading>
          <Text color={useColorModeValue("gray.700", "gray.300")} fontSize={{ base: "sm", md: "md" }}>
            L3 and L2 switches across buildings connect end devices and APs. L3 switches provide local inter-VLAN routing,
            while L2 switches aggregate edge connectivity, improving performance and fault isolation.
          </Text>

          <Heading size="sm" mt={4} mb={2}>2.3 Perimeter Layer</Heading>
          <Text color={useColorModeValue("gray.700", "gray.300")} fontSize={{ base: "sm", md: "md" }}>
            Firewalls and edge GE switches connect the network to ISPs, enforce security policies, and prevent unauthorized access.
          </Text>

          <Heading size="sm" mt={4} mb={2}>2.4 DMZ (Demilitarized Zone)</Heading>
          <Text color={useColorModeValue("gray.700", "gray.300")} fontSize={{ base: "sm", md: "md" }}>
            Servers (web, DNS, RADIUS) are placed in a dedicated DMZ VLAN to carefully control external access while
            allowing secure internal communication.
          </Text>
        </GlassCard>

        {/* 3. Network Diagram already above */}

        {/* 3.1 External Connectivity */}
        <GlassCard mb={8}>
          <Heading size="sm" mb={3}>3.1 External Connectivity</Heading>
          <List spacing={2} color={useColorModeValue("gray.700", "gray.300")}>
            <ListItem><ListIcon as={CheckCircleIcon} color="green.400" />NTC — 40 Mbps</ListItem>
            <ListItem><ListIcon as={CheckCircleIcon} color="green.400" />Vianet — 80 Mbps</ListItem>
            <ListItem><ListIcon as={CheckCircleIcon} color="green.400" />Border Gateway Router (BGR): Public IP 103.5.150.7</ListItem>
            <ListItem><ListIcon as={CheckCircleIcon} color="green.400" />Public ASN: 58456</ListItem>
          </List>
        </GlassCard>

        {/* 3.2–3.5 Narrative */}
        <GlassCard mb={8}>
          <Heading size="sm" mb={2}>3.2 Perimeter Layer</Heading>
          <Text color={useColorModeValue("gray.700", "gray.300")} fontSize={{ base: "sm", md: "md" }} mb={3}>
            The GE switch connects the BGR to a Cyberoam 200iNG firewall (public IP 103.5.150.3) and the core L3 switch.
            The firewall performs NAT, AAA, bandwidth management, and UTM (IPS, antivirus, content filtering).
          </Text>
          <Heading size="sm" mb={2}>3.3 Core Layer</Heading>
          <Text color={useColorModeValue("gray.700", "gray.300")} fontSize={{ base: "sm", md: "md" }} mb={3}>
            The central L3 switch routes between VLANs and aggregates: Boys Hostel L3, Girls/Masters Hostel L2,
            Department L3s, CIT AP VLAN, and the Server DMZ.
          </Text>
          <Heading size="sm" mb={2}>3.4 Distribution/Access Layer</Heading>
          <Text color={useColorModeValue("gray.700", "gray.300")} fontSize={{ base: "sm", md: "md" }} mb={3}>
            Hostels and departments are segmented into VLANs. Boys Hostel uses VLAN 51–53 (wired) and 56–58 (APs).
            Girls Hostel uses VLAN 6; Masters Hostel uses VLAN 7; Department devices and attendance use VLAN 8 and 4 respectively.
          </Text>
          <Heading size="sm" mb={2}>3.5 Server and RADIUS Placement</Heading>
          <Text color={useColorModeValue("gray.700", "gray.300")} fontSize={{ base: "sm", md: "md" }}>
            The DMZ hosts web, primary/secondary DNS, and RADIUS servers. The firewall allows only approved flows
            to and from the DMZ, keeping internal networks secure while providing necessary services.
          </Text>
        </GlassCard>

        {/* 4. Firewall Policies */}
        <GlassCard mb={8}>
          <Heading size="md" mb={3}>4. Firewall Access Control Policies and DMZ</Heading>
          <List spacing={2} color={useColorModeValue("gray.700", "gray.300")}
            fontSize={{ base: "sm", md: "md" }}>
            <ListItem><ListIcon as={CheckCircleIcon} color="green.400" />Server management ports restricted from student networks.</ListItem>
            <ListItem><ListIcon as={CheckCircleIcon} color="green.400" />P2P traffic blocked to conserve bandwidth.</ListItem>
            <ListItem><ListIcon as={CheckCircleIcon} color="green.400" />User authentication with device limits (max 3 simultaneous devices).</ListItem>
            <ListItem><ListIcon as={CheckCircleIcon} color="green.400" />Time-based bandwidth priority for academic/administrative users.</ListItem>
            <ListItem><ListIcon as={CheckCircleIcon} color="green.400" />Strict DMZ access control; only required services exposed.</ListItem>
          </List>
        </GlassCard>

        {/* 5. VLAN and Trunking */}
        <GlassCard mb={8}>
          <Heading size="md" mb={3}>5. VLAN and Trunking</Heading>
          <List spacing={2} color={useColorModeValue("gray.700", "gray.300")}>
            <ListItem>Core L3 uplinks to distribution/access switches are trunk ports.</ListItem>
            <ListItem>Only relevant VLANs are allowed per trunk.</ListItem>
            <ListItem>Segmentation isolates traffic, enhances security, and simplifies troubleshooting.</ListItem>
          </List>
        </GlassCard>

        {/* 6. Issues and Improvements */}
        <GlassCard mb={8}>
          <Heading size="md" mb={3}>6. Current Issues and Suggested Improvements</Heading>
          <List spacing={3} color={useColorModeValue("gray.700", "gray.300")}>
            <ListItem>
              <Text fontWeight="semibold">Low-Speed Switches:</Text>
              <Text>Upgrade to Gigabit/10G switches to reduce congestion and future-proof the network.</Text>
            </ListItem>
            <ListItem>
              <Text fontWeight="semibold">Environmental Damage in Boys Hostel:</Text>
              <Text>Install dust-proof, lockable racks with mesh covers; relocate to protected areas if possible.</Text>
            </ListItem>
            <ListItem>
              <Text fontWeight="semibold">Rusted RJ-45 Connectors:</Text>
              <Text>Replace with gold-plated connectors, improve cable management, and schedule periodic inspections.</Text>
            </ListItem>
          </List>
        </GlassCard>

        {/* 7. IP Addressing Scheme */}
        <GlassCard mb={8}>
          <Heading size="md" mb={3}>7. IP Addressing Scheme</Heading>
          <List spacing={2} color={useColorModeValue("gray.700", "gray.300")}>
            <ListItem>Private ranges for internal communication (10.x.x.x and select 192.168.x.x).</ListItem>
            <ListItem>Public IPs: Edge Router 103.5.150.7, Firewall 103.5.150.3.</ListItem>
            <ListItem>DMZ servers use static IPs within 192.168.18.0/24.</ListItem>
            <ListItem>Base network: 10.100.0.0/16; VLANs are allocated from this aggregate.</ListItem>
          </List>
        </GlassCard>

        {/* 8. VLAN Design Tables */}
        <Stack spacing={6} mb={10}>
          <Heading size="md">8. VLAN Design</Heading>
          <DataTable columns={segmentColumns} data={segmentData} caption="Segments and Subnets" />
          <DataTable columns={vlanUsageColumns} data={vlanUsageData} caption="VLAN Usage Overview" />
          <DataTable columns={vlanDetailedColumns} data={vlanDetailedData} caption="Detailed VLAN Plan" />
        </Stack>

        {/* 9. Network Flow */}
        <GlassCard mb={8}>
          <Heading size="md" mb={3}>9. Network Flow</Heading>
          <List spacing={2} color={useColorModeValue("gray.700", "gray.300")}>
            <ListItem>1. Internet traffic enters via dual ISPs → BGR</ListItem>
            <ListItem>2. Routed to GE Switch → Firewall</ListItem>
            <ListItem>3. Firewall applies security and NAT → forwards to Core L3</ListItem>
            <ListItem>4. Core L3 routes traffic to distribution switches per VLAN</ListItem>
            <ListItem>5. Hosts access internal resources or DMZ servers as needed</ListItem>
            <ListItem>6. Student internet access authenticated via RADIUS in DMZ</ListItem>
            <ListItem>7. Firewall applies bandwidth and time-based prioritization</ListItem>
          </List>
        </GlassCard>

        {/* 10. Conclusion */}
        <GlassCard mb={4}>
          <Heading size="md" mb={3}>10. Conclusion</Heading>
          <Text color={useColorModeValue("gray.700", "gray.300")}
            fontSize={{ base: "sm", md: "md" }}>
            The Pulchowk Campus network leverages a hierarchical, VLAN-segmented design with strong firewall controls
            and a dedicated DMZ. Dual-ISP connectivity provides high availability. Upgrading aging switches, protecting
            racks, and replacing corroded connectors will enhance performance and reliability. Centralized RADIUS ensures
            proper authentication and controlled student access, making the network secure and efficient.
          </Text>
        </GlassCard>
      </Container>
    </Box>
  );
};

export default CampusNetworkStudy;
