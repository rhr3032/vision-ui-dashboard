

import React, { Component } from "react";
import Chart from "react-apexcharts";

class BarChart extends Component {
  constructor(props) {
    super(props);
    this.state = {
      chartData: Array.isArray(props.barChartData) ? props.barChartData : [],
      chartOptions: props.barChartOptions || {},
    };
  }

  componentDidMount() {
    const { barChartData, barChartOptions } = this.props;

    this.setState({
      chartData: barChartData,
      chartOptions: barChartOptions,
    });
  }

  componentDidUpdate(prevProps) {
    const { barChartData, barChartOptions } = this.props;
    if (prevProps.barChartData !== barChartData || prevProps.barChartOptions !== barChartOptions) {
      this.setState({
        chartData: Array.isArray(barChartData) ? barChartData : [],
        chartOptions: barChartOptions || {},
      });
    }
  }

  render() {
    const { chartData, chartOptions } = this.state;
    if (!Array.isArray(chartData)) {
      return null;
    }
    return (
      <Chart
        options={chartOptions}
        series={chartData}
        type='bar'
        width='100%'
        height='100%'
      />
    );
  }
}

export default BarChart;
