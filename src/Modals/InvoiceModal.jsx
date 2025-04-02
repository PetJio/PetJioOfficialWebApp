import { Modal } from 'flowbite-react';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import { useRef } from 'react';

const InvoiceModal = ({ invoiceModal, setInvoiceModal, invoiceId, transactionHistoryData1 }) => {
    console.log('transactionHistoryData1', transactionHistoryData1);

    const matchedTransactions = transactionHistoryData1?.data?.filter(
        (item) => item.id === invoiceId
    );

    console.log('matchedTransactions', matchedTransactions);
    const formattedDate = new Intl.DateTimeFormat('en-GB', {
        day: '2-digit',
        month: '2-digit',
        year: '2-digit',
    }).format(new Date(matchedTransactions?.[0].created_at));

    const invoiceRef = useRef(null);

    const downloadInvoice = async () => {
        try {
            if (!invoiceRef.current) {
                throw new Error('Invoice element not found');
            }

            const canvas = await html2canvas(invoiceRef.current);
            const imgData = canvas.toDataURL('image/png');
            const pdf = new jsPDF('p', 'mm', 'a4');
            const pdfWidth = pdf.internal.pageSize.getWidth();
            const pdfHeight = pdf.internal.pageSize.getHeight();
            pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
            pdf.save('invoice.pdf');
        } catch (error) {
            console.error('Error generating PDF:', error.message);
        }
    };
    return (
        <>
            <Modal
                show={invoiceModal}
                onClose={() => {
                    setInvoiceModal(false);
                }}
                size="2xl"
            >
                <Modal.Header className="coose_product_bg border-0 mr-2 mt-2 p-0 pop_title">
                    &nbsp;
                </Modal.Header>
                <Modal.Body>
                    <div className="min-h-screen bg-gray-100 p-8">
                        <div
                            ref={invoiceRef}
                            className="max-w-4xl mx-auto bg-white shadow-md rounded-lg"
                        >
                            {/* Header */}
                            <header className="p-6 border-b border-gray-200">
                                <div className="flex justify-between items-center">
                                    <h1 className="text-xl font-bold">Invoice</h1>
                                    <div>
                                        <p className="text-sm text-gray-500">
                                            Date: {formattedDate}
                                        </p>
                                        <p className="text-sm text-gray-500">Invoice #12345</p>
                                    </div>
                                </div>
                            </header>

                            {/* Client Details */}
                            <section className="p-6">
                                <div className="mb-4">
                                    <h2 className="text-lg font-semibold">Billed To:</h2>
                                    <p className="text-gray-700">
                                        {matchedTransactions?.[0]?.User?.first_name}{' '}
                                        {matchedTransactions?.[0]?.User?.last_name}
                                    </p>
                                    <p className="text-gray-700">
                                        {matchedTransactions?.[0]?.User?.phone}
                                    </p>
                                    <p className="text-gray-700">
                                        {' '}
                                        {matchedTransactions?.[0]?.User?.email}
                                    </p>
                                    <p className="text-gray-700">
                                        {matchedTransactions?.[0]?.UserAddress
                                            ? matchedTransactions?.[0]?.UserAddress?.country
                                            : ''}
                                    </p>
                                    {/* <p className="text-gray-700">City, State, ZIP</p> */}
                                    <p className="text-gray-700">
                                        {' '}
                                        {matchedTransactions?.[0]?.UserAddress
                                            ? matchedTransactions?.[0]?.UserAddress?.state
                                            : ''}
                                    </p>
                                    <p className="text-gray-700">
                                        {' '}
                                        {matchedTransactions?.[0]?.UserAddress
                                            ? matchedTransactions?.[0]?.UserAddress?.city
                                            : ''}
                                    </p>
                                </div>
                                <div>
                                    <h2 className="text-lg font-semibold">From:</h2>
                                    <p className="text-gray-700">Storylimo</p>
                                    <p className="text-gray-700">456 Business Ave</p>
                                    <p className="text-gray-700">City, State, ZIP</p>
                                </div>
                            </section>

                            {/* Invoice Items */}
                            <section className="p-6">
                                <table className="min-w-full bg-white border border-gray-200">
                                    <thead>
                                        <tr>
                                            <th className="border-b border-gray-200 px-4 py-2 text-left text-gray-700">
                                                Plan Name
                                            </th>

                                            <th className="border-b border-gray-200 px-4 py-2 text-right text-gray-700">
                                                Amount
                                            </th>
                                            <th className="border-b border-gray-200 px-4 py-2 text-right text-gray-700">
                                                Transaction Type
                                            </th>
                                            <th className="border-b border-gray-200 px-4 py-2 text-right text-gray-700">
                                                Total
                                            </th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        <tr>
                                            <td className="border-b border-gray-200 px-4 py-2">
                                                {matchedTransactions?.[0]?.Plan?.plan_name}
                                            </td>
                                            <td className="border-b border-gray-200 px-4 py-2 text-right">
                                                ${matchedTransactions?.[0]?.total_balance}
                                            </td>
                                            <td className="border-b border-gray-200 px-4 py-2 text-right">
                                                ${matchedTransactions?.[0]?.transaction_type}
                                            </td>
                                            <td className="border-b border-gray-200 px-4 py-2 text-right">
                                                ${matchedTransactions?.[0]?.total_balance}
                                            </td>
                                        </tr>
                                    </tbody>
                                </table>
                            </section>

                            {/* Summary */}
                            <section className="p-6 border-t border-gray-200">
                                <div className="flex justify-between items-center">
                                    <p className="text-gray-700">Subtotal:</p>
                                    <p className="font-semibold">
                                        {' '}
                                        ${matchedTransactions?.[0]?.total_balance}
                                    </p>
                                </div>
                                {/* <div className="flex justify-between items-center">
              <p className="text-gray-700">Tax (10%):</p>
              <p className="font-semibold">$17.50</p>
            </div> */}
                                <div className="flex justify-between items-center">
                                    <p className="text-gray-700">Total:</p>
                                    <p className="font-bold text-lg">
                                        {' '}
                                        ${matchedTransactions?.[0]?.total_balance}
                                    </p>
                                </div>
                            </section>

                            {/* Footer */}
                            <footer className="p-6 bg-gray-50 text-center text-sm text-gray-500">
                                Thank you for your business!
                            </footer>
                        </div>
                        <div className="text-center">
                            <button
                                onClick={downloadInvoice}
                                className="text-center justify-center mt-4 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
                            >
                                Download
                            </button>
                        </div>
                    </div>
                </Modal.Body>
            </Modal>
        </>
    );
};
export default InvoiceModal;
