const HtmlWebpackPlugin=require('html-webpack-plugin')
const ModuleFederationPlugin=require('webpack/lib/container/ModuleFederationPlugin')

module.exports= {
    mode: "development",
    entry: './src/index.js',
    devServer: {
        port: 3001,
        historyApiFallback: true,
    },
    resolve: {
        extensions: ['.js', '.jsx']
    },
    module: {
        rules: [{
            test: /\.jsx?$/,
            loader: "babel-loader",
            exclude: /node_modules/,
            options: {presets: ['@babel/preset-react']}
        }]
    },
    plugins: [
        new ModuleFederationPlugin ({
            name:'catalog',
            filename:'remoteEntry.js',
            exposes:{
                './ProductList': './src/ProductList',
            },
            shared:{react: {singleton: true}, 'react-dom':{singleton: true}}
        }),
        new HtmlWebpackPlugin({template: "./public/index.html"})
    ]
}