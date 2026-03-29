import "./HomePage.scss";

import { CountriesList } from "../../components";

export function HomePage() {
  return (
    <main>
      <div className="container">
        <CountriesList />
      </div>
    </main>
  );
}
