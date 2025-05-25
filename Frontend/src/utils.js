export const sortTableData = (data, sortConfig) => {
    let sortableData = [...data];
    // console.log("sortConfig", sortableData);
    if ((sortConfig !== null & sortConfig !== undefined )&& sortConfig.key) {
        if (sortConfig.key === 'estado') {
            sortableData.sort((a) => {
                const valA = a[sortConfig.key];

                if (valA == null) return 0;
                if (valA.toLowerCase() == "pendiente" | valA.toLowerCase() == "esperando correcciones") return sortConfig.direction === 'ascending' ? -1 : 1;
                if (valA.toLowerCase() !== "pendiente" | valA.toLowerCase() !== "esperando correcciones") return sortConfig.direction === 'ascending' ? 1 : -1;
               
            });
        }
        else{
            sortableData.sort((a, b) => {
                const valA = a[sortConfig.key];
                const valB = b[sortConfig.key];

                if (valA == null && valB == null) return 0;
                if (valA == null) return sortConfig.direction === 'ascending' ? 1 : -1;
                if (valB == null) return sortConfig.direction === 'ascending' ? -1 : 1;

                if (typeof valA === 'string' && typeof valB === 'string') {
                    const comparison = valA.localeCompare(valB, undefined, { sensitivity: 'base' });
                    return sortConfig.direction === 'ascending' ? comparison : -comparison;
                } else {
                    if (valA < valB) {
                        return sortConfig.direction === 'ascending' ? -1 : 1;
                    }
                    if (valA > valB) {
                        return sortConfig.direction === 'ascending' ? 1 : -1;
                    }
                    return 0;
                }
            });
        }
    }
    // console.log("sortConfig", sortableData);
    return sortableData;
};