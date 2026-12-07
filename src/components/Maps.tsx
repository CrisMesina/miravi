export const Maps = () => {
    return (

        <div className="w-full px-4 py-8">
            <div className="mb-10 max-w-2xl">
                <h2 className="text-3xl font-bold tracking-tight text-stone-900 dark:text-white sm:text-4xl">
                    Ubicación
                </h2>
                <div className="w-15 bg-black dark:bg-white h-1 mt-2"></div>
            </div>
            <iframe
                className="w-full h-112.5"
                src="https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d6521.6227786032405!2d-70.90387949596399!3d-34.212568954861275!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1ses-419!2scl!4v1796066588330!5m2!1ses-419!2scl"
                loading="lazy"
            ></iframe>
        </div>
    )
}