import Flex from "components/basic/flex";
import { Span } from "components/basic/text";
import Heading from "components/basic/heading";
import Slider from "react-slick";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Sector, Cell, PieChart, Pie } from 'recharts';
import { useState } from "react";
import CCard from "components/pages/ccard";
import NewsSidebar from "components/pages/sidebar/news";
import { Table } from "antd";
import { DataLoader } from "components/pages/loader";
import { formatBigNumber } from "utils/other.util";

interface DashboardUIProps {
    totalBalance: any
    loading: boolean
    proposalList: Array<any>
}

const COLORS = ['#AA00FF', '#F0A30A', '#E3C800', '#1BA1E2', '#FA6800'];

const renderActiveShape = (props: any) => {
    const RADIAN = Math.PI / 180;
    const { cx, cy, midAngle, innerRadius, outerRadius, startAngle, endAngle, fill, payload, percent, value, label } = props;
    const sin = Math.sin(-RADIAN * midAngle);
    const cos = Math.cos(-RADIAN * midAngle);
    const sx = cx + (outerRadius + 10) * cos;
    const sy = cy + (outerRadius + 10) * sin;
    const mx = cx + (outerRadius + 30) * cos;
    const my = cy + (outerRadius + 30) * sin;
    const ex = mx + (cos >= 0 ? 1 : -1) * 22;
    const ey = my;
    const textAnchor = cos >= 0 ? 'start' : 'end';

    return (
        <g>
            <text x={cx} y={cy} dy={8} textAnchor="middle" fill={fill}>
                {payload.name}
            </text>
            <Sector
                cx={cx}
                cy={cy}
                innerRadius={innerRadius}
                outerRadius={outerRadius}
                startAngle={startAngle}
                endAngle={endAngle}
                fill={fill}
            />
            <Sector
                cx={cx}
                cy={cy}
                startAngle={startAngle}
                endAngle={endAngle}
                innerRadius={outerRadius + 6}
                outerRadius={outerRadius + 10}
                fill={fill}
            />
            <path d={`M${sx},${sy}L${mx},${my}L${ex},${ey}`} stroke={fill} fill="none" />
            <circle cx={ex} cy={ey} r={2} fill={fill} stroke="none" />
            <text
                fontSize={12}
                x={ex + (cos >= 0 ? 1 : -1) * 10}
                y={ey}
                textAnchor={textAnchor}
                fill="white"
                fontFamily="Mulish"
            >
                {`${label} ${formatBigNumber(value)}`}
            </text>
            <text
                fontSize={12}
                x={ex + (cos >= 0 ? 1 : -1) * 12}
                y={ey}
                dy={18}
                textAnchor={textAnchor}
                fill="#999"
                fontFamily="Mulish"
            >
                {`${(percent * 100).toFixed(2)}%`}
            </text>
        </g>
    );
};

const data = [
    {
        name: '1',
        uv: 4000,
        pv: 2400,
        amt: 2400,
    },
    {
        name: '2',
        uv: 3000,
        pv: 1398,
        amt: 2210,
    },
    {
        name: '3',
        uv: 2000,
        pv: 9800,
        amt: 2290,
    },
    {
        name: '4',
        uv: 2780,
        pv: 3908,
        amt: 2000,
    },
    {
        name: '5',
        uv: 1890,
        pv: 4800,
        amt: 2181,
    },
    {
        name: '6',
        uv: 2390,
        pv: 3800,
        amt: 2500,
    },
    {
        name: '7',
        uv: 3490,
        pv: 4300,
        amt: 2100,
    },
    {
        name: '8',
        uv: 3500,
        pv: 3900,
        amt: 1900
    },
    {
        name: '9',
        uv: 2200,
        pv: 3900,
        amt: 1900
    },
    {
        name: '10',
        uv: 4500,
        pv: 3900,
        amt: 1900
    },
    {
        name: '11',
        uv: 3590,
        pv: 3200,
        amt: 1900
    },
    {
        name: '12',
        uv: 2560,
        pv: 1900,
        amt: 3900
    }
];


export default function DashboardUI({ totalBalance, proposalList, loading }: DashboardUIProps) {

    const settings = {
        infinite: true,
        speed: 500,
        slidesToShow: 3,
        slidesToScroll: 1,
        arrows: false,
        touchMove: true,
        draggable: true,
        responsive: [
            {
                breakpoint: 1620,
                settings: {
                    slidesToShow: 4,
                    slidesToScroll: 3,
                    infinite: true,
                }
            },
            {
                breakpoint: 1320,
                settings: {
                    slidesToShow: 3,
                    slidesToScroll: 3,
                    infinite: true,
                }
            },
            {
                breakpoint: 600,
                settings: {
                    slidesToShow: 2,
                    slidesToScroll: 2,
                }
            },
            {
                breakpoint: 480,
                settings: {
                    slidesToShow: 1,
                    slidesToScroll: 1
                }
            }
        ]
    };

    const columns = [
        {
            title: 'Name',
            dataIndex: 'proposalName',
            key: 'proposalName',
        },
        {
            title: 'Date',
            dataIndex: 'time',
            key: 'time',
        },
        {
            title: 'Type',
            dataIndex: 'newType',
            key: 'newType',
        },
        {
            title: 'Status',
            dataIndex: 'newStatus',
            key: 'newStatus',
        },
        {
            title: 'For',
            dataIndex: 'newVotes',
            key: 'newVotes',
        },
        {
            title: 'Against',
            dataIndex: 'newAgainsts',
            key: 'newAgainsts',
        }
    ];

    const [activeIndex, setActiveIndex] = useState(0);


    const onPieEnter = (_: any, index: any) => {
        setActiveIndex(index);
    };

    return (
        <Flex $style={{
            fDirection: "column",
            w: "100%",
            p: "2rem 1rem 1rem 1rem"
        }}>
            <Flex $style={{
                fDirection: "column",
                mb: "2rem"
            }}>
                <Heading level={4}>Dashboard</Heading>
            </Flex>
            <Flex $style={{
                mb: "1rem",
                overflow: "auto"
            }}>
                <Slider {...{ ...settings, slidesToShow: 5 }}>
                    <Flex $style={{
                        p: "0 1rem 0 0"
                    }}>
                        <CCard symbol="polygon" />
                    </Flex>

                    <Flex $style={{
                        p: "0 1rem 0 0"
                    }}>
                        <CCard symbol="eth" />
                    </Flex>

                    <Flex $style={{
                        p: "0 1rem 0 0"
                    }}>
                        <CCard symbol="bnb" />
                    </Flex>

                    <Flex $style={{
                        p: "0 1rem 0 0"
                    }}>
                        <CCard symbol="busd" />
                    </Flex>

                    <Flex $style={{
                        p: "0 1rem 0 0"
                    }}>
                        <CCard symbol="usdt" />
                    </Flex>
                </Slider>
            </Flex>
            <Flex $style={{
                gap: "1rem",
                mb: "1rem",
                minH: "25rem",
                queries: {
                    1024: {
                        fDirection: "column"
                    }
                }
            }}>
                <Flex $style={{
                    fDirection: "column",
                    background: "#0F0F13",
                    radius: "1rem",
                    p: "1rem",
                    minH: "20rem",
                    w: "70%",
                    queries: {
                        1024: {
                            w: "100%"
                        }
                    }
                }}>
                    <Flex $style={{
                        p: "1rem"
                    }}>
                        <Heading level={5}>LNT Price</Heading>
                    </Flex>
                    <ResponsiveContainer width="100%" height="100%">
                        <AreaChart
                            width={500}
                            height={400}
                            data={data}
                            margin={{
                                top: 10,
                                right: 30,
                                left: 0,
                                bottom: 0,
                            }}
                        >
                            <XAxis
                                fontFamily="Mulish"
                                dataKey="name"
                                fontSize={12}
                            />
                            <YAxis
                                fontFamily="Mulish"
                                fontSize={12}
                            />
                            <Tooltip />
                            <Area type="monotone" dataKey="uv" stroke="#39B8FF" fill="#39B8FF" />
                        </AreaChart>
                    </ResponsiveContainer>
                </Flex>
                <Flex $style={{
                    fDirection: "column",
                    background: "#0F0F13",
                    radius: "1rem",
                    flex: "1",
                    p: "1rem"
                }}>
                    <Flex $style={{
                        p: "1rem"
                    }}>
                        <Heading level={5}>LANDAO Balance</Heading>
                    </Flex>

                    {
                        totalBalance ?
                            <Flex $style={{
                                fDirection: "column"
                            }}>
                                <Flex $style={{
                                    fDirection: "column",
                                    p: "1rem",
                                    h: "20rem",
                                    queries: {
                                        1024: {
                                            w: "100%"
                                        }
                                    }
                                }}>

                                    <ResponsiveContainer width="100%" height="100%">
                                        <BarChart width={150} height={40} data={totalBalance}>
                                            <Tooltip
                                                content={<CustomTooltip />}
                                            />
                                            <Bar
                                                radius={[10, 10, 10, 10]}
                                                dataKey="value"
                                                fill="#8884d8"
                                            >
                                                {totalBalance.map((entry: any, index: number) => (
                                                    <Cell key={`cell-${index}`} fill={COLORS[index % 20]} />
                                                ))}      {data.map((entry, index) => (
                                                    <Cell key={`cell-${index}`} fill={COLORS[index % 20]} />
                                                ))}
                                            </Bar>
                                        </BarChart>
                                    </ResponsiveContainer>
                                </Flex>
                                <Flex $style={{
                                    hAlign: "center",
                                    gap: "1rem",
                                    fWrap: "wrap"
                                }}>
                                    {
                                        COLORS.map((color, index) => {
                                            return (
                                                <Flex $style={{
                                                    vAlign: "center",
                                                    gap: ".5rem",
                                                }}>
                                                    <Flex $style={{
                                                        w: ".5rem",
                                                        h: ".5rem",
                                                        radius: "100%",
                                                        background: color
                                                    }}></Flex>
                                                    <Span $style={{
                                                        size: ".6rem"
                                                    }}>
                                                        {
                                                            totalBalance[index]?.label
                                                        }
                                                    </Span>
                                                </Flex>
                                            )
                                        })
                                    }
                                </Flex>
                            </Flex>
                            : <DataLoader />
                    }
                </Flex>
            </Flex>
            <Flex $style={{
                gap: "1rem",
                queries: {
                    1260: {
                        fDirection: "column"
                    }
                }
            }}>
                <Flex $style={{
                    background: "#0F0F13",
                    fDirection: "column",
                    p: "2rem",
                    radius: "1rem",
                    w: "70%",
                    queries: {
                        1260: {
                            w: "100%"
                        }
                    }
                }}>
                    <Flex $style={{
                        mb: "1rem"
                    }}>
                        <Heading level={5}>Top Proposals</Heading>
                    </Flex>
                    <Table loading={loading} style={{
                        width: "100%"
                    }} dataSource={proposalList} columns={columns} />
                </Flex>
                <Flex $style={{
                    background: "#0F0F13",
                    p: "1rem",
                    radius: "1rem",
                    w: "30%",
                    queries: {
                        1260: {
                            w: "100%",
                            h: "20rem",
                            hAlign: "center"
                        }
                    }
                }}>
                    <Flex $style={{
                        w: "100%",
                        maxW: "30rem",
                        fDirection: "column"
                    }}>
                        {
                            totalBalance ?
                                <Flex $style={{
                                    w: "100%",
                                    maxW: "30rem",
                                    h: "100%",
                                    maxH: "30rem",
                                    hAlign: "flex-start",
                                    vAlign: "center",
                                    fDirection: "column",
                                    queries: {
                                        1220: {
                                            h: "20rem",
                                            w: "100%",
                                            maxW: "100%"
                                        }
                                    }
                                }}>
                                    <Flex $style={{
                                        w: "100%",
                                        p: "1rem"
                                    }}>
                                        <Heading level={5}>
                                            Admin Balance
                                        </Heading>
                                    </Flex>
                                    <ResponsiveContainer width="100%" height="100%">
                                        <PieChart width={400} height={400}>
                                            <Pie
                                                activeIndex={activeIndex}
                                                activeShape={renderActiveShape}
                                                data={totalBalance}
                                                cx="50%"
                                                cy="50%"
                                                innerRadius={60}
                                                outerRadius={80}
                                                fill="#8884d8"
                                                dataKey="value"
                                                onMouseEnter={onPieEnter}
                                                paddingAngle={5}

                                            >
                                                {totalBalance.map((entry: any, index: number) => (
                                                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                                ))}
                                            </Pie>
                                        </PieChart>
                                    </ResponsiveContainer>
                                    <Flex $style={{
                                        hAlign: "center",
                                        gap: "1rem",
                                        fWrap: "wrap"
                                    }}>
                                        {
                                            COLORS.map((color, index) => {
                                                return (
                                                    <Flex $style={{
                                                        vAlign: "center",
                                                        gap: ".5rem",
                                                    }}>
                                                        <Flex $style={{
                                                            w: ".5rem",
                                                            h: ".5rem",
                                                            radius: "100%",
                                                            background: color
                                                        }}></Flex>
                                                        <Span $style={{
                                                            size: ".6rem"
                                                        }}>
                                                            {
                                                                totalBalance[index]?.label
                                                            }
                                                        </Span>
                                                    </Flex>
                                                )
                                            })
                                        }
                                    </Flex>
                                </Flex> : <DataLoader />
                        }
                    </Flex>
                </Flex>
            </Flex>
            <NewsSidebar />
        </Flex>
    )
}

interface CustomToolTipProps {
    active?: boolean
    payload?: any
    label?: string
}

export const CustomTooltip = ({ active, payload, label }: CustomToolTipProps) => {
    if (active && payload && payload.length) {
        return (
            <Flex $style={{
                background: "#1E1E24",
                p: "1rem",
                radius: "1rem",
                gap: ".5rem"
            }}>
                <Heading level={5}>
                    {
                        payload[0].payload.label
                    }
                </Heading>
                <Span>:</Span>
                <Span>
                    {
                        formatBigNumber(payload[0].payload.value)
                    }
                </Span>
            </Flex>
        );
    }

    return null;
};