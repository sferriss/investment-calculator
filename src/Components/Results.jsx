import {calculateInvestmentResults, formatter} from "../util/investment.js";

export default function Results({input}) {
    const result = calculateInvestmentResults(input)

    console.log(result)
    return <table id="result">
        <thead>
        <tr>
            <th>Year</th>
            <th>Investment Value</th>
            <th>Interest (Year)</th>
            <th>Total Interest</th>
            <th>Invested Capital</th>
        </tr>
        </thead>
        <tbody>
        {result.map((data) => {
            const totalInvestedCapital = input.initialInvestment + (data.year * input.annualInvestment);
            const totalInterest = data.valueEndOfYear - totalInvestedCapital;
            return <tr key={data.year}>
                <td>{data.year}</td>
                <td>{formatter.format(data.valueEndOfYear)}</td>
                <td>{formatter.format(data.interest)}</td>
                <td>{formatter.format(totalInterest)}</td>
                <td>{formatter.format(totalInvestedCapital)}</td>
            </tr>
        })}
        </tbody>
    </table>;
}