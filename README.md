# X States Location Selector

A React application for selecting a country, state, and city. The selectors are
cascading: choosing a country loads its states, and choosing a state loads its
cities. The selected location is shown once all three values have been chosen.

## Run locally

Install dependencies and start the Vite development server:

```sh
npm install
npm run dev
```

Open the local URL printed by Vite (usually `http://localhost:5173/`). This
project uses Vite to serve and compile React/JSX; opening `index.html` with a
static server such as VS Code Live Server will not run the app correctly.

Other available checks:

```sh
npm run lint
npm run build
```

## Location data source

Location data is currently loaded from the Crio Location Selector API:

`https://crio-location-selector.onrender.com`

The app uses these endpoints:

| Data | Request |
| --- | --- |
| Countries | `GET /countries` |
| States | `GET /country={country}/states` |
| Cities | `GET /country={country}/state={state}/cities` |

Country and state values are URL-encoded before being added to requests. The
API response is expected to be an array, or an object with the array in its
`data` property.

> The API was selected for the current implementation; confirm that it matches
> the project task requirements before relying on it for submission.

## Implementation and selection logic

The UI and its behavior are implemented in `src/App.jsx`; styles are in
`src/App.css`, with global page styles in `src/index.css`.

- On initial render, an effect requests the country list.
- Selecting a country stores it, clears any previous state and city selection,
  empties their option lists, and requests that country's states.
- Selecting a state stores it, clears the previous city, empties the city
  options, and requests the cities for the selected country and state.
- The state selector stays disabled until a country is selected. The city
  selector stays disabled until a state is selected.
- The selection summary is rendered only after a country, state, and city have
  all been selected.
- A failed or unsuccessful request displays an error message instead of
  silently presenting the request as successful.

The API base URL is defined by the `API_BASE` constant near the top of
`src/App.jsx`. The country, state, and city choices are loaded at runtime; they
are not stored as a local static dataset.
