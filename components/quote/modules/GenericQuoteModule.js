import React, { useState } from 'react';
import { isUkNapkinPath, napkinQuoteMarketOptions } from '../../../data/napkin-uk';
import {
  buildCatalogQuoteLine,
  fieldOptions,
  getModuleFields,
  normalizeQuoteValues,
  quoteFieldMin,
  quoteOptionError,
  showsCustomDimensions,
} from '../../../data/quote-modules';
import { cn } from '../../../lib/cn';
import QuantityField from '../QuantityField';
import QuoteOptionField, { quoteControlClass } from '../QuoteOptionField';

export default function GenericQuoteModule({ catalogItem, existing, onSave }) {
  const fields = getModuleFields(catalogItem.moduleId);
  const initial = { ...(existing?.options || {}) };
  if (existing?.qty) initial.qty = existing.qty;

  const [error, setError] = useState('');
  const [values, setValues] = useState(() => {
    const next = { ...initial };
    fields.forEach((field) => {
      if (field.type === 'qty' && next.qty == null) next.qty = quoteFieldMin(field, next);
      if (field.type === 'dimensions') {
        if (next.width == null) next.width = '';
        if (next.length == null) next.length = '';
      }
      if ((field.type === 'text' || field.type === 'textarea') && next[field.key] == null) next[field.key] = '';
    });
    return normalizeQuoteValues(fields, next);
  });

  const setField = (key, value) => {
    setError('');
    setValues((prev) => {
      const next = { ...prev, [key]: value };
      if ((key === 'sizePreset' || key === 'size') && !/custom/i.test(String(value))) {
        next.width = '';
        next.length = '';
      }
      return normalizeQuoteValues(fields, next);
    });
  };

  const save = () => {
    const message = quoteOptionError(fields, values);
    if (message) {
      setError(message);
      return;
    }
    let next = values;
    if (typeof window !== 'undefined' && isUkNapkinPath(window.location.pathname)) {
      const extra = napkinQuoteMarketOptions(catalogItem.moduleId);
      if (extra) next = { ...extra, ...values, market: 'uk', href: window.location.pathname };
    }
    onSave(buildCatalogQuoteLine(catalogItem, next));
  };

  return (
    <div className="space-y-6">
      {fields.map((field) => {
        if (field.type === 'chips' || field.type === 'select') {
          const options = fieldOptions(field, values);
          if (field.hideWhenSingle && options.length < 2) return null;

          if (field.type === 'select') {
            const groups = [];
            options.forEach((option) => {
              const name = option.group || '';
              let group = groups.find((item) => item.name === name);
              if (!group) {
                group = { name, options: [] };
                groups.push(group);
              }
              group.options.push(option);
            });
            return (
              <QuoteOptionField key={field.key} label={field.label}>
                {field.hint && <p className="mb-2 max-w-sm text-xs text-stone-500">{field.hint}</p>}
                <select
                  value={values[field.key] || ''}
                  onChange={(event) => setField(field.key, event.target.value)}
                  className={cn(quoteControlClass, 'w-full max-w-sm')}
                >
                  {groups.map((group) => (
                    group.name ? (
                      <optgroup key={group.name} label={group.name}>
                        {group.options.map((option) => (
                          <option key={option.value} value={option.value}>{option.label}</option>
                        ))}
                      </optgroup>
                    ) : (
                      group.options.map((option) => (
                        <option key={option.value} value={option.value}>{option.label}</option>
                      ))
                    )
                  ))}
                </select>
              </QuoteOptionField>
            );
          }

          return (
            <QuoteOptionField key={field.key} label={field.label}>
              {field.hint && <p className="mb-2 max-w-sm text-xs text-stone-500">{field.hint}</p>}
              <div className="flex flex-wrap justify-center gap-1.5">
                {options.map((option) => (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() => setField(field.key, option.value)}
                    className={cn(
                      'h-8 rounded-md border px-2.5 text-xs font-medium',
                      values[field.key] === option.value
                        ? 'border-stone-900 bg-stone-900 text-white'
                        : 'border-stone-200 bg-white text-stone-700 hover:border-stone-400'
                    )}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            </QuoteOptionField>
          );
        }

        if (field.type === 'note') {
          return (
            <QuoteOptionField key={field.key} label={field.label}>
              <p className="text-sm font-medium text-stone-800">{field.text}</p>
            </QuoteOptionField>
          );
        }

        if (field.type === 'qty') {
          return (
            <QuoteOptionField key={field.key} label={field.label}>
              {field.hint && <p className="mb-2 max-w-sm text-xs text-stone-500">{field.hint}</p>}
              <QuantityField value={values.qty} min={quoteFieldMin(field, values)} onCommit={(qty) => setField('qty', qty)} />
            </QuoteOptionField>
          );
        }

        if (field.type === 'dimensions') {
          if (!showsCustomDimensions(field, values)) {
            return null;
          }
          const unit = field.unit || 'mm';
          return (
            <QuoteOptionField key={`${field.key}-dimensions`} label={`${field.label} (${unit})`}>
              {field.hint && <p className="mb-2 max-w-sm text-xs text-stone-500">{field.hint}</p>}
              <div className="flex items-end justify-center gap-3">
                <label className="flex flex-col items-center gap-1">
                  <span className="text-[11px] font-medium text-stone-500">Width</span>
                  <input
                    type="text"
                    inputMode="decimal"
                    value={values.width || ''}
                    onChange={(e) => setField('width', e.target.value.replace(/[^\d.]/g, ''))}
                    placeholder="0"
                    className={cn(quoteControlClass, 'w-20 text-center')}
                  />
                </label>
                <span className="mb-2 text-stone-400">×</span>
                <label className="flex flex-col items-center gap-1">
                  <span className="text-[11px] font-medium text-stone-500">{field.crossLabel || 'Length'}</span>
                  <input
                    type="text"
                    inputMode="decimal"
                    value={values.length || ''}
                    onChange={(e) => setField('length', e.target.value.replace(/[^\d.]/g, ''))}
                    placeholder="0"
                    className={cn(quoteControlClass, 'w-20 text-center')}
                  />
                </label>
              </div>
            </QuoteOptionField>
          );
        }

        if (field.type === 'textarea') {
          return (
            <QuoteOptionField key={field.key} label={field.label}>
              {field.hint && <p className="mb-2 max-w-sm text-xs text-stone-500">{field.hint}</p>}
              <textarea
                value={values[field.key] || ''}
                onChange={(e) => setField(field.key, e.target.value)}
                rows={3}
                className="w-full max-w-sm rounded-lg border border-stone-300 bg-white px-3 py-2 text-sm text-stone-900 shadow-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
            </QuoteOptionField>
          );
        }

        return (
          <QuoteOptionField key={field.key} label={field.label}>
            <input
              type="text"
              value={values[field.key] || ''}
              onChange={(e) => setField(field.key, e.target.value)}
              placeholder={field.key === 'notes' || field.label === 'Size' ? 'e.g. 100 mm' : ''}
              className={cn(quoteControlClass, 'w-40')}
            />
          </QuoteOptionField>
        );
      })}

      {error && <p className="text-sm text-red-600">{error}</p>}
      <div className="flex justify-center">
        <button
          type="button"
          onClick={save}
          className="rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
        >
          {existing ? 'Update quote' : 'Add to quote'}
        </button>
      </div>
    </div>
  );
}
