

import React from "react";
import ReactApexChart from "react-apexcharts";

class LineChart extends React.Component {
  constructor(props) {
    super(props);

    this.state = {
      chartData: Array.isArray(props.lineChartData) ? props.lineChartData : [],
      chartOptions: props.lineChartOptions || {},
    };
  }

  componentDidMount() {
    const { lineChartData, lineChartOptions } = this.props;

    this.setState({
      chartData: lineChartData,
      chartOptions: lineChartOptions,
    });
  }

  componentDidUpdate(prevProps) {
    const { lineChartData, lineChartOptions } = this.props;
    if (prevProps.lineChartData !== lineChartData || prevProps.lineChartOptions !== lineChartOptions) {
      this.setState({
        chartData: Array.isArray(lineChartData) ? lineChartData : [],
        chartOptions: lineChartOptions || {},
      });
    }
  }

  render() {
    const { chartData, chartOptions } = this.state;
    if (!Array.isArray(chartData)) {
      return null;
    }
    return (
      <ReactApexChart
        options={chartOptions}
        series={chartData}
        type='area'
        width='100%'
        height='100%'
      />
    );
  }
}

export default LineChart;
