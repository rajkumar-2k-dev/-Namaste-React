# Install Tailwind CSS with Parcel

Setting up Tailwind CSS in a Parcel project.

## 01. Create your project

Start by creating a new Parcel project if you don't have one set up
already.

The common approach is to add Parcel as a development dependency to your
project.

**Terminal**

``` bash
mkdir my-project
cd my-project
npm init -y
npm install parcel
mkdir src
touch src/index.html
```

## 02. Install Tailwind CSS

Install `tailwindcss` and `@tailwindcss/postcss` using npm.

**Terminal**

``` bash
npm install tailwindcss @tailwindcss/postcss
```

## 03. Configure PostCSS

Create a `.postcssrc` file in your project root and enable the
`@tailwindcss/postcss` plugin.

**.postcssrc**

``` json
{
  "plugins": {
    "@tailwindcss/postcss": {}
  }
}
```

## 04. Import Tailwind CSS

Create a `src/index.css` file and add the Tailwind CSS import.

**src/index.css**

``` css
@import "tailwindcss";
```

## 05. Start your build process

Run Parcel with your HTML file as the entry point.

**Terminal**

``` bash
npx parcel src/index.html
```

## 06. Start using Tailwind CSS in your project

Add the CSS file to the `<head>` section of your HTML file. Then, start
using Tailwind CSS utility classes to style your content.

**src/index.html**

``` html
<!doctype html>
<html>
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <link href="./index.css" type="text/css" rel="stylesheet" />
  </head>
  <body>
    <h1 class="text-3xl font-bold underline">
      Hello world!
    </h1>
  </body>
</html>
```
