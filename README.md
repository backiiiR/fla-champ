<p align="center"> <img src="frontend/src/assets/img/grisu.png" width="100" alt="Grisu"> </p> 
<p align="center"> 
Interactive Technologies Project 1.Semester
</p>

# FLA - Trainingsapp <!-- omit in toc -->

- [Parts](#parts)
  - [Common](#common)
  - [Backend](#backend)
    - [Architecture](#architecture)
    - [Database](#database)
    - [Config](#config)
  - [Frontend](#frontend)
    - [Styling](#styling)
- [Release](#release)
- [PNPM](#pnpm)
  - [Windows Powershell](#windows-powershell)
  - [Linux](#linux)
  - [Via npm](#via-npm)
- [TS STYLE GUIDE](#ts-style-guide)

## Parts

This is a monorepository that uses PNPM. For further information about PNPM see the [pnpm section](#pnpm). With PNPM installed all project/workspace dependencies can be installed via:

```bash
pnpm i
```

Short command to start development:

```bash
pnpm dev
```

### Common

The common folder/project is referenced in the .tsconfig files of other projects. Contains typescript files that can be used both in frontend and backend.

### Backend

Uses [NestJs](https://nestjs.com/) Framework. Start development:

```bash
pnpm run backend
# or shorter
pnpm b
```

#### Architecture

Each REST endpoint should use one DTO for the request and one for the response. Each Validation-DTO-Class implements an interface that is shared with the frontend via the common folder. 

#### Database

MongoDB is used as database. It is necessary to setup a local mongoDB instance. Docker Desktop is recommended for this. The connection url can be changed via the config file.

#### Config

There are config files located at `./backend/config`. Variables in the format `${PROCESS_ENV}` will be replaced with the environment variable set on the system. By default nest.js will load an `.env` file located at `./backend` - the projects root.

### Frontend

Uses [Angular](https://angular.dev/) Framework. Start development:

```bash
pnpm run frontend
# or shorter
pnpm f
```

#### Styling

[Tailwind](https://tailwindcss.com/) --> Never leave HTML  
[Flowbite](https://flowbite.com/) --> Component library that is built on top of Tailwind  
[ngIcons](https://ng-icons.github.io/ng-icons/#/browse-icons) --> Angular package for including svg icons

The default color palette can be changed in the `tailwind.config.ts` file.

## Release

The CI/CD Pipeline is configured to run each time a commit in semantic-versioning style is commited on the default branch. Therefore there are three commands specified in the monorepos root.

```bash
pnpm run rel:patch
pnpm run rel:minor
pnpm run rel:major
```

After running one of the commands you will be able to push to git. Pay attention to the fact that an error will be thrown if your git working directory is not clean.

## PNPM

Alternative to npm [https://pnpm.io/](https://pnpm.io/):

### Windows Powershell

```powershell
iwr https://get.pnpm.io/install.ps1 -useb | iex
```

### Linux

```bash
wget -qO- https://get.pnpm.io/install.sh | ENV="$HOME/.bashrc" SHELL="$(which bash)" bash -
```

### Via npm

```bash
npm install -g pnpm
```

## TS STYLE GUIDE

General ts-docs: [https://www.typescriptlang.org/docs/handbook/intro.html](https://www.typescriptlang.org/docs/handbook/intro.html)

I recommend using this style guide: [https://ts.dev/style/](https://ts.dev/style/)

Shall we use Eslint in addition to prettier? There are several formats out there:

- [https://www.npmjs.com/package/eslint-config-airbnb-typescript](https://www.npmjs.com/package/eslint-config-airbnb-typescript)
- [https://github.com/standard/ts-standard](https://github.com/standard/ts-standard)
- [https://github.com/google/gts](https://github.com/google/gts)
