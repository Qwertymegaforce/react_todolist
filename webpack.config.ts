import  webpack from "webpack";
import HtmlWebpackPlugin from 'html-webpack-plugin';
import path from 'path';


const config : webpack.Configuration = {
    entry: path.resolve(__dirname, "./src/index.tsx"),
    resolve: {
        extensions: [".tsx", ".ts", ".js"],
    },
    module: {
        rules: [
            {
                test: /\.(ts|js)x?$/,
                exclude: /node_modules/,
                use: ["babel-loader"]
            },
            // {
            //     test: /.ts$/,
            //     use: 'ts-loader',
            //     exclude: /node_modules/
            // }
        ],
    },
    output: {
        path: path.resolve(__dirname, "./dist"),
        filename: "bundle.js",
    },
    mode: "development",
    plugins: [new HtmlWebpackPlugin({
        template: path.resolve(__dirname, "./src/index.html")
    })]
}

export default config;