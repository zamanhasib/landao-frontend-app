import Flex from "components/basic/flex";
import Heading from "components/basic/heading";
import Icon from "components/basic/icon";
import { Span } from "components/basic/text";
import Card from "components/pages/card";
import Slider from "react-slick";
import { useState } from 'react';
import { PieChart, Pie, Sector, Cell, ResponsiveContainer } from 'recharts';
import CCard from "components/pages/ccard";
import NewsSidebar from "components/pages/sidebar/news";
import { Table } from "antd";
import { DataLoader } from "components/pages/loader";
import { formatBigNumber } from "utils/other.util";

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



interface OverviewPageUIProps {
    totalBalance: any
    trxs: any
    loading: boolean
    trxLoading: boolean
}

export default function OverviewPageUI({ totalBalance, trxs, loading, trxLoading }: OverviewPageUIProps) {

    const [activeIndex, setActiveIndex] = useState(0);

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
                breakpoint: 1900,
                settings: {
                    slidesToShow: 3,
                    slidesToScroll: 1,
                    infinite: true,
                }
            },
            {
                breakpoint: 1520,
                settings: {
                    slidesToShow: 2,
                    slidesToScroll: 1,
                    infinite: true,
                }
            },
            {
                breakpoint: 1440,
                settings: {
                    slidesToShow: 3,
                    slidesToScroll: 1,
                    infinite: true,
                }
            },
            {
                breakpoint: 1240,
                settings: {
                    slidesToShow: 2,
                    slidesToScroll: 1,
                    infinite: true,
                }
            },
            {
                breakpoint: 860,
                settings: {
                    slidesToShow: 1,
                    slidesToScroll: 1,
                    infinite: true,
                }
            }
        ]
    };

    const coinSettings = {
        infinite: true,
        speed: 500,
        slidesToShow: 5,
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
            title: 'Date',
            dataIndex: 'timeStamp',
            key: 'timeStamp',
        },
        {
            title: 'From',
            dataIndex: 'from',
            key: 'from',
        },
        {
            title: 'To',
            dataIndex: 'to',
            key: 'to',
        },
        {
            title: 'Value',
            dataIndex: 'value',
            key: 'value',
        },
        {
            title: 'Token',
            dataIndex: 'tokenSymbol',
            key: 'tokenSymbol',
        },
    ];

    const onPieEnter = (_: any, index: any) => {
        setActiveIndex(index);
    };

    return (
        <Flex $style={{
            fDirection: "column",
            overflow: "auto"
        }}>
            <Flex $style={{
                fDirection: "column",
                overflow: "auto",
                p: "2rem 1rem 1rem 1rem"
            }}>
                <Flex $style={{
                    mb: "1rem"
                }}>
                    <Heading level={3}>Overview</Heading>
                </Flex>
                <Flex $style={{
                    mb: "2rem"
                }}>
                    <Slider {...settings}>
                        <Flex $style={{
                            p: "0 1rem 0 0"
                        }}>
                            <Card currency="eth" bg="linear-gradient(134deg, #282828 11.94%, #0B0B0B 84.33%);" shape={<Icon icon="shape-2" />} />
                        </Flex>
                        <Flex $style={{
                            p: "0 1rem 0 0"
                        }}>
                            <Card currency="usdt" bg="linear-gradient(134deg, #A5DB92 0%, #007C05 100%);" shape={<Icon width="100%" icon="shape-3" />} />
                        </Flex>
                        <Flex $style={{
                            p: "0 1rem 0 0"
                        }}>
                            <Card currency="busd" bg="linear-gradient(134deg, #3431C2 15.53%, #CD2525 91.74%);" shape={<Icon height="100%" icon="shape-4" />} />
                        </Flex>
                        <Flex $style={{
                            p: "0 1rem 0 0"
                        }}>
                            <Card currency="bnb" bg="linear-gradient(133deg, #000 3.65%, #0FB8B8 87.89%);" shape={<Icon icon="shape-5" />} />
                        </Flex>
                        <Flex $style={{
                            p: "0 1rem 0 0"
                        }}>
                            <Card currency="lnt" bg="linear-gradient(106deg, #064A7D 1.98%, #642401 98%);" shape={<Icon icon="shape-6" />} />
                        </Flex>
                        <Flex $style={{
                            p: "0 1rem 0 0"
                        }}>
                            <Card currency="lgt" bg="linear-gradient(43deg, #212241 0%, #3a4a5e 46%, #545766 100%);" shape={<Icon icon="shape-3" />} />
                        </Flex>
                        <Flex $style={{
                            p: "0 1rem 0 0"
                        }}>
                            <Card currency="polygon" bg="linear-gradient(160deg, #00649e 0%, #6aaea6 100%);" shape={<Icon icon="shape-5" />} />
                        </Flex>
                    </Slider>
                </Flex>
                <Flex $style={{
                    mb: "1rem",
                    overflow: "auto"
                }}>
                    <Slider {...{ ...coinSettings, slidesToShow: 5 }}>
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
            </Flex>
            <Flex $style={{
                background: "#0F0F13",
                p: "2rem 1rem 1rem 1rem",
                vAlign: "flex-start",
                queries: {
                    1220: {
                        fDirection: "column"
                    }
                }
            }}>
                <Flex $style={{
                    fDirection: "column",
                    flex: "1",
                    p: "1rem",
                    gap: "1rem",
                    overflow: "auto",
                    w: "100%"
                }}>
                    <Heading level={5}>
                        Last Transaction
                    </Heading>
                    <Table loading={trxLoading} style={{
                        width: "100%"
                    }} dataSource={trxs} columns={columns} />
                </Flex>
                {
                    !loading ? <Flex $style={{
                        maxW: "30rem",
                        w: "100%",
                        h: "100%",
                        minH: "20rem",
                        maxH: "30rem",
                        p: "2rem 1rem 1rem 1rem",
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
                            p: "0 1rem"
                        }}>
                            <Heading level={5}>
                                Your Balance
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
                    </Flex> :
                        <Flex $style={{
                            w: "100%",
                            maxW: "30rem",
                            minH: "25rem",
                            vAlign: "center",
                            hAlign: "center",
                        }}>
                            <DataLoader />
                        </Flex>
                }
            </Flex>
            <NewsSidebar />
        </Flex>
    )
}