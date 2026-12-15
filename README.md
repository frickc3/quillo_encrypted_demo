# quillo_encrypted_demo

A Quillo demo web app with user authentication using a encrypted sqlite database styled with TailwindCSS.

Thanks to Restimguay for Quillo (see github.com/quillolang/quillo for details).

## Features

- Uses NodeJS for TailwindCss and DaisyUI.
- Uses NodeJS npm-run-all for run-p command (starts Tailwind watcher and Quillo server).
- Uses Dotenvx for encryption of .env (DB_KEY).

## Installation

```bash
Git clone this repository.

This uses my slightly modified version of quillo (added support for Sqlcipher).
```

## Usage

```quillo
copy .env_example to .env
set your DB_KEY (you will need it to open the sqlite db)
npm run encrypt (encrypts the .env file)

npm run dev (starts the Tailwind watcher and the Quillo server)
Open a browser to http://localhost:8080
```

## License

Released under the MIT license. See the [LICENSE](LICENSE) file for details.
