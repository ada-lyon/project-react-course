export default function Content({ firstName, lastName, age, department}) {
    return (
        <div className="bg-white shadow-md rounded-lg p-6 mb-4 border border-gray-200 hover:shadow-lg transition-shadow">
            <h3 className="text-xl font-bold text-gray-800 mb-2">
                Salut {firstName}
            </h3>
            <div className="space-y-1">
                <p className="text-gray-600">
                    <span className="font-semibold">Nom :</span> {lastName}
                </p>
                <p className="text-gray-600">
                    <span className="font-semibold">Âge :</span> {age} ans
                </p>
                <p className="text-gray-600">
                    <span className="font-semibold">Département :</span> {department}
                </p>
            </div>
        </div>
    )
}