import { Meta, StoryObj, moduleMetadata } from '@storybook/angular';
import { AtomTextComponent } from '../../lib/atoms/atom-text.component/atom-text.component';

const meta: Meta<AtomTextComponent> = {
  title: 'Atoms/Text',
  component: AtomTextComponent,
  decorators: [
    moduleMetadata({
      imports: [AtomTextComponent],
    }),
  ],
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
Basic text atom used across tables, forms, and layouts.

### Features
- Default and muted text
- Consistent typography
- Accessible by default
        `,
      },
    },
  },
  argTypes: {
    text: { control: 'text' },
    muted: { control: 'boolean' },
  },
};

export default meta;
type Story = StoryObj<AtomTextComponent>;

export const Default: Story = {
  args: {
    text: 'Application Reference',
    muted: false,
  },
};

export const Muted: Story = {
  args: {
    text: 'No data available',
    muted: true,
  },
};

export const InTable: Story = {
  render: () => ({
    template: `
      <table>
        <tr>
          <td style="padding:12px">
            <app-atom-text text="Lactuca sativa L."></app-atom-text>
          </td>
        </tr>
      </table>
    `,
  }),
};
