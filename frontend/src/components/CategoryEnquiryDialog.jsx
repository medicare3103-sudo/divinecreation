import { forwardRef } from 'react';
import { X } from 'lucide-react';
import EnquiryForm from './EnquiryForm';

const CategoryEnquiryDialog = forwardRef(function CategoryEnquiryDialog(
  { target, onClose },
  ref
) {
  const title = target?.requirement
    ? `Enquire — ${target.requirement}`
    : target?.categoryName
      ? `Enquire — ${target.categoryName}`
      : 'Wholesale Fabric Enquiry';

  return (
    <dialog
      ref={ref}
      className="dc-dialog"
      aria-labelledby="dc-cat-enquiry-title"
      onClick={(e) => {
        if (e.target === ref?.current) onClose();
      }}
    >
      <div
        className="d-flex align-items-center justify-content-between px-4 py-3 border-bottom"
        style={{ borderColor: 'var(--dc-border-gold)' }}
      >
        <div>
          <span
            className="small text-uppercase d-block"
            style={{ letterSpacing: '0.16em', color: 'var(--dc-gold-dark)' }}
          >
            {target?.enquiryType === 'Sample Request' ? 'Sample Swatch Request' : 'Wholesale Quotation Request'}
          </span>
          <h2 id="dc-cat-enquiry-title" className="h5 mb-0 dc-display">
            {title}
          </h2>
        </div>
        <button
          type="button"
          className="dc-icon-btn"
          style={{ color: 'var(--dc-charcoal)' }}
          aria-label="Close enquiry dialog"
          onClick={onClose}
        >
          <X size={18} />
        </button>
      </div>
      <div className="p-4 overflow-auto">
        {target && (
          <EnquiryForm
            compact
            headingId="dc-cat-enquiry-title"
            defaultCategory={target.categoryName || ''}
            defaultRequirement={target.requirement || target.categoryName || ''}
            defaultQuantity={
              target.enquiryType === 'Sample Request' ? 'Sample Requirement' : ''
            }
            defaultType={target.enquiryType || 'Wholesale Quote'}
          />
        )}
      </div>
    </dialog>
  );
});

export default CategoryEnquiryDialog;
