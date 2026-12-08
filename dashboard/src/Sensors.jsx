function Sensors({ t }) {
    // Placeholder content for the Sensors page until its detailed view is added.
    return (
        <div className="sensors">
            <h1 className="eq-appear-title">{t("sensors")}</h1>
            <p className="eq-appear" style={{ "--appear-delay": "80ms" }}>{t("sensorsPageDescription")}</p>
        </div>
    );
}

export default Sensors;
