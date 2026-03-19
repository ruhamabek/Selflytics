import {
	Avatar,
	AvatarFallback,
	AvatarImage,
} from "@Selflytics/ui/components/avatar";
import {
	Card,
	CardContent,
	CardHeader,
	CardTitle,
} from "@Selflytics/ui/components/card";
import {
	ChartContainer,
	ChartTooltip,
	ChartTooltipContent,
} from "@Selflytics/ui/components/chart";
import { Separator } from "@Selflytics/ui/components/separator";
import {
	Sidebar,
	SidebarContent,
	SidebarGroup,
	SidebarGroupContent,
	SidebarHeader,
	SidebarMenu,
	SidebarMenuBadge,
	SidebarMenuButton,
	SidebarMenuItem,
	SidebarProvider,
	SidebarTrigger,
} from "@Selflytics/ui/components/sidebar";
import {
	Table,
	TableBody,
	TableCell,
	TableHead,
	TableHeader,
	TableRow,
} from "@Selflytics/ui/components/table";
import { ThemeToggle } from "@Selflytics/ui/components/theme-toggle";
import { createFileRoute, redirect } from "@tanstack/react-router";
import {
	ArrowLeftRight,
	Bell,
	FileText,
	HelpCircle,
	LayoutDashboard,
	MessageSquare,
	Newspaper,
	Settings,
	TrendingUp,
	Wallet,
} from "lucide-react";
import {
	CartesianGrid,
	Cell,
	Line,
	LineChart,
	Pie,
	PieChart,
	XAxis,
} from "recharts";
import { getPayment } from "@/functions/get-payment";
import { getUser } from "@/functions/get-user";

export const Route = createFileRoute("/dashboard")({
	component: RouteComponent,
	beforeLoad: async () => {
		const session = await getUser();
		const customerState = await getPayment();
		return { session, customerState };
	},
	loader: async ({ context }) => {
		if (!context.session) {
			throw redirect({
				to: "/login",
			});
		}
	},
});

const performanceData = [
	{ month: "Jan 2024", portfolio: -5, benchmark: -8 },
	{ month: "Feb 2024", portfolio: 1, benchmark: -3 },
	{ month: "Mar 2024", portfolio: -3, benchmark: -6 },
	{ month: "Apr 2024", portfolio: -1, benchmark: -5 },
	{ month: "May 2024", portfolio: 2, benchmark: -3 },
	{ month: "Jun 2024", portfolio: -2, benchmark: -6 },
	{ month: "Jul 2024", portfolio: 3, benchmark: 1 },
];

const allocationData = [
	{ name: "Liquidity", value: 64 },
	{ name: "Bonds", value: 17 },
	{ name: "Equities", value: 16 },
	{ name: "Real estate", value: 3 },
];

const transactions = [
	{
		date: "2024-07-01",
		type: "Buy",
		typeColor:
			"bg-green-500/20 text-green-700 dark:bg-green-500/10 dark:text-green-500 hover:bg-green-500/30",
		ticker: "AAPL",
		quantity: 10,
		ppu: "$150",
		value: "$1,500",
		fee: "$10",
		net: "$1,490",
	},
	{
		date: "2024-07-01",
		type: "Sell",
		typeColor:
			"bg-slate-500/20 text-slate-700 dark:bg-slate-500/10 dark:text-slate-500 hover:bg-slate-500/30",
		ticker: "TSL",
		quantity: 5,
		ppu: "$700",
		value: "$3,500",
		fee: "$15",
		net: "$3,845",
	},
	{
		date: "2024-07-01",
		type: "Dividend",
		typeColor:
			"bg-slate-800 text-slate-100 dark:bg-slate-200 dark:text-slate-900 hover:bg-slate-700",
		ticker: "MSF",
		quantity: "-",
		ppu: "-",
		value: "$50",
		fee: "-",
		net: "$50",
	},
	{
		date: "2024-07-01",
		type: "Dividend",
		typeColor:
			"bg-slate-800 text-slate-100 dark:bg-slate-200 dark:text-slate-900 hover:bg-slate-700",
		ticker: "WTS",
		quantity: "-",
		ppu: "-",
		value: "$50",
		fee: "-",
		net: "$50",
	},
	{
		date: "2024-07-01",
		type: "Buy",
		typeColor:
			"bg-green-500/20 text-green-700 dark:bg-green-500/10 dark:text-green-500 hover:bg-green-500/30",
		ticker: "AMZ",
		quantity: 3,
		ppu: "$3,000",
		value: "$9,000",
		fee: "$20",
		net: "$8,980",
	},
	{
		date: "2024-07-01",
		type: "Sell",
		typeColor:
			"bg-slate-500/20 text-slate-700 dark:bg-slate-500/10 dark:text-slate-500 hover:bg-slate-500/30",
		ticker: "GOGL",
		quantity: 2,
		ppu: "$2,500",
		value: "$5,000",
		fee: "$12",
		net: "$4,988",
	},
];

function RouteComponent() {
	const { session } = Route.useRouteContext();

	return (
		<SidebarProvider className="h-full">
			<div className="flex min-h-screen w-full bg-muted/20 text-foreground">
				<Sidebar variant="sidebar" collapsible="icon" className="border-r">
					<SidebarHeader className="flex h-16 items-center justify-center p-4 py-5">
						<div className="flex w-full items-center justify-start gap-2 px-2 font-bold text-2xl tracking-tighter">
							INVEO
						</div>
					</SidebarHeader>
					<SidebarContent>
						<SidebarGroup>
							<SidebarGroupContent>
								<SidebarMenu>
									<SidebarMenuItem>
										<SidebarMenuButton
											isActive
											className="bg-foreground font-medium text-background hover:bg-foreground/90 hover:text-background"
										>
											<LayoutDashboard />
											<span>Dashboard</span>
										</SidebarMenuButton>
									</SidebarMenuItem>
									<SidebarMenuItem>
										<SidebarMenuButton className="font-medium text-muted-foreground">
											<Wallet />
											<span>Portfolio</span>
										</SidebarMenuButton>
									</SidebarMenuItem>
									<SidebarMenuItem>
										<SidebarMenuButton className="font-medium text-muted-foreground">
											<ArrowLeftRight />
											<span>Transactions</span>
										</SidebarMenuButton>
									</SidebarMenuItem>
									<SidebarMenuItem>
										<SidebarMenuButton className="font-medium text-muted-foreground">
											<TrendingUp />
											<span>Advisor program</span>
										</SidebarMenuButton>
									</SidebarMenuItem>
									<SidebarMenuItem>
										<SidebarMenuButton className="font-medium text-muted-foreground">
											<Newspaper />
											<span>Investor news</span>
										</SidebarMenuButton>
									</SidebarMenuItem>
									<SidebarMenuItem>
										<SidebarMenuButton className="font-medium text-muted-foreground">
											<MessageSquare />
											<span>Messages</span>
										</SidebarMenuButton>
										<SidebarMenuBadge className="rounded-full bg-foreground px-2 text-background">
											2
										</SidebarMenuBadge>
									</SidebarMenuItem>
									<SidebarMenuItem>
										<SidebarMenuButton className="font-medium text-muted-foreground">
											<FileText />
											<span>Invoices</span>
										</SidebarMenuButton>
									</SidebarMenuItem>
								</SidebarMenu>
							</SidebarGroupContent>
						</SidebarGroup>
						<div className="mt-auto" />
						<SidebarGroup className="mt-auto">
							<SidebarGroupContent>
								<SidebarMenu>
									<SidebarMenuItem>
										<SidebarMenuButton className="font-medium text-muted-foreground">
											<Settings />
											<span>Settings</span>
										</SidebarMenuButton>
									</SidebarMenuItem>
									<SidebarMenuItem>
										<SidebarMenuButton className="font-medium text-muted-foreground">
											<HelpCircle />
											<span>Support</span>
										</SidebarMenuButton>
									</SidebarMenuItem>
								</SidebarMenu>
							</SidebarGroupContent>
						</SidebarGroup>
					</SidebarContent>
				</Sidebar>

				<div className="flex h-screen w-full flex-1 flex-col overflow-hidden">
					<header className="sticky top-0 z-10 flex h-16 shrink-0 items-center justify-between border-b bg-background/50 px-6 backdrop-blur-md">
						<div className="flex items-center gap-4">
							<SidebarTrigger className="-ml-2" />
							<Separator orientation="vertical" className="h-6" />
							<div className="flex items-center gap-2 text-sm">
								<span className="font-medium text-foreground">Overview</span>
								<span className="text-muted-foreground">•</span>
								<span className="text-muted-foreground">Jul 24, 2024</span>
							</div>
						</div>
						<div className="flex items-center gap-4">
							<ThemeToggle />
							<Bell className="h-5 w-5 cursor-pointer text-muted-foreground" />
							<div className="ml-2 flex items-center gap-3 border-l pl-4">
								<Avatar className="h-8 w-8">
									<AvatarImage
										src={session?.user.image || "https://github.com/shadcn.png"}
									/>
									<AvatarFallback>
										{session?.user.name?.charAt(0) || "EN"}
									</AvatarFallback>
								</Avatar>
								<span className="hidden font-medium text-sm sm:block">
									{session?.user.name || "Emma Nicholson"}
								</span>
							</div>
						</div>
					</header>

					<main className="w-full flex-1 overflow-y-auto pb-10">
						<div className="mx-auto max-w-[1400px] space-y-6 p-6">
							<div className="flex w-full flex-col items-stretch gap-6 xl:flex-row">
								{/* Portfolio Performance Chart */}
								<div className="w-full min-w-[60%] flex-[2]">
									<Card className="h-full border-muted/60 shadow-sm">
										<CardHeader className="flex flex-row items-center justify-between pb-2">
											<CardTitle className="font-semibold text-xl">
												Portfolio Performance
											</CardTitle>
											<div className="flex items-center gap-2">
												<select className="rounded-md border bg-background px-2 py-1 font-medium text-muted-foreground text-sm outline-none">
													<option>One year</option>
												</select>
											</div>
										</CardHeader>
										<CardContent>
											<div className="mb-6 flex flex-col gap-1">
												<div className="flex flex-row items-start justify-between">
													<div className="flex items-baseline gap-2">
														<span className="flex items-center font-medium text-[2.5rem] text-green-500 tracking-tight">
															<TrendingUp className="mr-2 h-6 w-6 stroke-[3]" />
															1.75%
														</span>
													</div>
													<div className="flex flex-col items-end space-y-1 text-muted-foreground text-sm">
														<div className="flex items-center gap-2">
															<div className="h-2 w-2 rounded-sm bg-green-500" />
															Your portfolio
														</div>
														<div className="flex items-center gap-2">
															<div className="h-2 w-2 rounded-sm bg-slate-500" />
															Benchmark
														</div>
													</div>
												</div>
												<span className="ml-8 font-medium text-foreground text-sm tracking-wide">
													+ €5,625
												</span>
											</div>

											<div className="mt-4 h-[280px] w-full">
												<ChartContainer
													config={{
														portfolio: {
															label: "Your portfolio",
															color: "hsl(var(--chart-2))",
														},
														benchmark: {
															label: "Benchmark",
															color: "hsl(var(--muted-foreground))",
														},
													}}
													className="h-full w-full"
												>
													<LineChart
														data={performanceData}
														margin={{ top: 5, right: 10, left: -20, bottom: 0 }}
													>
														<CartesianGrid
															strokeDasharray="3 3"
															vertical={false}
															stroke="hsl(var(--border))"
															opacity={0.5}
														/>
														<XAxis
															dataKey="month"
															tickLine={false}
															axisLine={false}
															tickMargin={10}
															tick={{
																fill: "hsl(var(--muted-foreground))",
																fontSize: 12,
															}}
															minTickGap={30}
														/>
														<ChartTooltip content={<ChartTooltipContent />} />
														<Line
															type="monotone"
															dataKey="benchmark"
															stroke="#64748b"
															strokeWidth={2}
															dot={false}
														/>
														<Line
															type="monotone"
															dataKey="portfolio"
															stroke="#4ade80"
															strokeWidth={2}
															dot={false}
														/>
													</LineChart>
												</ChartContainer>
											</div>
										</CardContent>
									</Card>
								</div>

								{/* Assets Allocation Donut */}
								<div className="w-full flex-1 xl:min-w-[30%]">
									<Card className="h-full border-muted/60 shadow-sm">
										<CardHeader className="pb-2">
											<CardTitle className="font-semibold text-xl">
												Assets allocation
											</CardTitle>
											<div className="mt-4 flex w-fit items-center self-start rounded-md bg-muted/50 p-1">
												<button
													className="rounded-sm bg-background px-3 py-1.5 font-medium text-sm shadow-sm"
													type="button"
												>
													Asset classes
												</button>
												<button
													className="px-3 py-1.5 font-medium text-muted-foreground text-sm"
													type="button"
												>
													Currencies
												</button>
											</div>
										</CardHeader>
										<CardContent className="flex h-[calc(100%-80px)] flex-col items-center justify-center">
											<div className="relative flex h-[220px] w-[220px] items-center justify-center">
												<ChartContainer
													config={{
														liquidity: {
															label: "Liquidity",
															color: "hsl(var(--sidebar-primary))",
														},
														bonds: {
															label: "Bonds",
															color: "hsl(var(--sidebar-primary))",
														},
														equities: {
															label: "Equities",
															color: "hsl(var(--sidebar-primary))",
														},
														realestate: {
															label: "Real estate",
															color: "hsl(var(--sidebar-primary))",
														},
													}}
													className="h-full w-full"
												>
													<PieChart>
														<Pie
															data={allocationData}
															dataKey="value"
															nameKey="name"
															cx="50%"
															cy="50%"
															innerRadius={70}
															outerRadius={95}
															strokeWidth={3}
															paddingAngle={3}
														>
															<Cell fill="#94a3b8" />
															<Cell fill="#334155" />
															<Cell fill="#475569" />
															<Cell fill="#8b5cf6" />
														</Pie>
														<ChartTooltip content={<ChartTooltipContent />} />
													</PieChart>
												</ChartContainer>
												<div className="absolute inset-0 flex flex-col items-center justify-center text-center">
													<span className="font-bold text-3xl tracking-tight">
														100%
													</span>
													<span className="w-12 font-medium text-[10px] text-muted-foreground leading-tight">
														Total net assets
													</span>
												</div>
											</div>
											<div className="mt-8 w-full space-y-4">
												<div className="flex items-center justify-between text-sm">
													<div className="flex items-center gap-2">
														<div className="h-3 w-3 rounded-sm bg-slate-400" />{" "}
														<span className="font-medium text-muted-foreground">
															Liquidity
														</span>
													</div>
													<span className="font-semibold">64%</span>
												</div>
												<div className="flex items-center justify-between text-sm">
													<div className="flex items-center gap-2">
														<div className="h-3 w-3 rounded-sm bg-slate-700" />{" "}
														<span className="font-medium text-muted-foreground">
															Bonds
														</span>
													</div>
													<span className="font-semibold">17%</span>
												</div>
												<div className="flex items-center justify-between text-sm">
													<div className="flex items-center gap-2">
														<div className="h-3 w-3 rounded-sm bg-slate-600" />{" "}
														<span className="font-medium text-muted-foreground">
															Equities
														</span>
													</div>
													<span className="font-semibold">16%</span>
												</div>
												<div className="flex items-center justify-between text-sm">
													<div className="flex items-center gap-2">
														<div className="h-3 w-3 rounded-sm bg-violet-500" />{" "}
														<span className="font-medium text-muted-foreground">
															Real estate
														</span>
													</div>
													<span className="font-semibold">3%</span>
												</div>
											</div>
										</CardContent>
									</Card>
								</div>
							</div>

							<div className="flex w-full flex-col items-start gap-6 xl:flex-row">
								{/* Transactions Table */}
								<div className="w-full flex-1 xl:w-[50%]">
									<Card className="flex w-full flex-col items-start overflow-hidden border-muted/60 shadow-sm">
										<CardHeader className="flex w-full flex-row items-center justify-between pb-4">
											<CardTitle className="font-semibold text-xl">
												Transactions
											</CardTitle>
											<select className="rounded-md border bg-background px-2 py-1 font-medium text-muted-foreground text-sm outline-none">
												<option>Latest</option>
											</select>
										</CardHeader>
										<div className="w-full overflow-x-auto">
											<Table className="w-full min-w-full whitespace-nowrap">
												<TableHeader>
													<TableRow className="border-b/50 hover:bg-transparent">
														<TableHead className="font-semibold text-muted-foreground text-xs">
															Date
														</TableHead>
														<TableHead className="font-semibold text-muted-foreground text-xs">
															Type
														</TableHead>
														<TableHead className="font-semibold text-muted-foreground text-xs">
															Ticker
														</TableHead>
														<TableHead className="font-semibold text-muted-foreground text-xs">
															Quantity
														</TableHead>
														<TableHead className="font-semibold text-muted-foreground text-xs">
															PPU
														</TableHead>
														<TableHead className="font-semibold text-muted-foreground text-xs">
															Total Value
														</TableHead>
														<TableHead className="font-semibold text-muted-foreground text-xs">
															Fee
														</TableHead>
														<TableHead className="font-semibold text-muted-foreground text-xs">
															Net Amount
														</TableHead>
													</TableRow>
												</TableHeader>
												<TableBody>
													{transactions.map((tx, i) => (
														<TableRow
															key={i}
															className="border-b/50 text-sm hover:bg-transparent"
														>
															<TableCell className="text-muted-foreground">
																{tx.date}
															</TableCell>
															<TableCell>
																<span
																	className={`rounded-[4px] px-3 py-1 font-semibold text-xs ${tx.typeColor}`}
																>
																	{tx.type}
																</span>
															</TableCell>
															<TableCell className="font-bold">
																{tx.ticker}
															</TableCell>
															<TableCell className="text-muted-foreground">
																{tx.quantity}
															</TableCell>
															<TableCell className="text-muted-foreground">
																{tx.ppu}
															</TableCell>
															<TableCell className="font-medium text-muted-foreground">
																{tx.value}
															</TableCell>
															<TableCell className="text-muted-foreground">
																{tx.fee}
															</TableCell>
															<TableCell className="font-bold">
																{tx.net}
															</TableCell>
														</TableRow>
													))}
												</TableBody>
											</Table>
										</div>
									</Card>
								</div>

								{/* Summary */}
								<div className="w-full flex-1 xl:w-[25%]">
									<Card className="h-full border-muted/60 shadow-sm">
										<CardHeader className="pb-4">
											<CardTitle className="font-semibold text-xl">
												Summary
											</CardTitle>
										</CardHeader>
										<CardContent className="space-y-6 pt-2">
											<div>
												<h4 className="mb-2 font-medium text-foreground text-sm">
													Today
												</h4>
												<p className="font-medium text-[13px] text-muted-foreground leading-relaxed">
													Your portfolio has achieved a 10% return over the past
													year, outperforming the market benchmark. We can see
													consistent growth across diverse assets
												</p>
											</div>
											<Separator />
											<div>
												<h4 className="mb-2 font-medium text-foreground text-sm">
													Jun 20, 2024
												</h4>
												<p className="font-medium text-[13px] text-muted-foreground leading-relaxed">
													After three months of significant market downturns,
													July delivered some welcome relief before the start of
													the holiday season. While central banks continued to
													emphasise the...
												</p>
											</div>
										</CardContent>
									</Card>
								</div>

								{/* News */}
								<div className="w-full flex-1 px-2 xl:w-[25%]">
									<div className="space-y-6">
										<div className="mb-4">
											<h3 className="font-semibold text-xl">News</h3>
										</div>
										<div className="space-y-6">
											<div>
												<h4 className="mb-1.5 font-medium text-muted-foreground text-xs">
													June, 2024
												</h4>
												<h5 className="mb-2 font-semibold text-[15px]">
													Summer Investments
												</h5>
												<p className="mb-2 font-medium text-[13px] text-muted-foreground leading-relaxed">
													Over the past few years, european equities have seen
													significant foreign outflows and extreme bearish
													sentiment from the global investment community.
												</p>
												<span className="font-medium text-muted-foreground text-xs">
													Market • Economy
												</span>
											</div>
											<Separator />
											<div>
												<h4 className="mb-1.5 font-medium text-muted-foreground text-xs">
													June, 2024
												</h4>
												<h5 className="mb-2 font-semibold text-[15px]">
													Local equities stronger than ever
												</h5>
												<p className="mb-2 font-medium text-[13px] text-muted-foreground leading-relaxed">
													June marks the end of a very rewarding first half of
													2024 for investors as well as an especially strong
													second quarter for local assets.
												</p>
												<span className="font-medium text-muted-foreground text-xs">
													Market • Economy
												</span>
											</div>
										</div>
									</div>
								</div>
							</div>
						</div>
					</main>
				</div>
			</div>
		</SidebarProvider>
	);
}
